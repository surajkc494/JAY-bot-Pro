import { useCallback, useEffect, useMemo, useState } from "react";
import { askGemini } from "../services/geminiService";

const STORAGE_KEY = "my-chatbot-chats";
const THEME_KEY = "my-chatbot-theme";

const promptSuggestions = [
  {
    title: "Write a landing page headline",
    prompt: "Generate a polished headline for a SaaS product landing page.",
  },
  {
    title: "Brainstorm new product ideas",
    prompt: "Suggest five innovative AI assistant features for a productivity app.",
  },
  {
    title: "Summarize this text",
    prompt: "Summarize how generative AI is changing the design workflow.",
  },
  {
    title: "Draft an email reply",
    prompt: "Write a friendly follow-up email after a sales demo.",
  },
];

const createId = () => `chat_${Date.now()}_${Math.random().toString(16).slice(2)}`;

const createEmptyChat = () => ({
  id: createId(),
  title: "New chat",
  messages: [],
  updatedAt: new Date().toISOString(),
});

const formatTitle = (text) => {
  const trimmed = text.trim();
  if (!trimmed) {
    return "New chat";
  }

  if (trimmed.length > 28) {
    return `${trimmed.slice(0, 28)}...`;
  }

  return trimmed;
};

const loadPersistedChats = () => {
  if (typeof window === "undefined") {
    return [createEmptyChat()];
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;

    if (Array.isArray(parsed) && parsed.length) {
      return parsed;
    }
  } catch (error) {
    console.warn("Failed to parse persisted chat history", error);
  }

  return [createEmptyChat()];
};

const loadPersistedTheme = () => {
  if (typeof window === "undefined") {
    return false;
  }

  return localStorage.getItem(THEME_KEY) === "dark";
};

export function useChat() {
  const initialChats = loadPersistedChats();
  const [chats, setChats] = useState(initialChats);
  const [activeChatId, setActiveChatId] = useState(initialChats[0]?.id);
  const [inputValue, setInputValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [darkMode, setDarkMode] = useState(() => loadPersistedTheme());
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeChat = useMemo(
    () => chats.find((chat) => chat.id === activeChatId) || chats[0],
    [activeChatId, chats]
  );

  const filteredChats = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) {
      return chats;
    }

    return chats.filter((chat) => {
      const titleMatch = chat.title.toLowerCase().includes(query);
      const messageMatch = chat.messages.some((message) =>
        message.text.toLowerCase().includes(query)
      );
      return titleMatch || messageMatch;
    });
  }, [searchTerm, chats]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    localStorage.setItem(THEME_KEY, darkMode ? "dark" : "light");
  }, [darkMode]);

  const showToast = useCallback((text, variant = "success") => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    setToasts((current) => [...current, { id, text, variant }]);
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3600);
  }, []);

  const closeToast = useCallback((id) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const replaceChatMessages = useCallback((chatId, messages) => {
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? { ...chat, messages, updatedAt: new Date().toISOString() }
          : chat
      )
    );
  }, []);

  const updateChat = useCallback((chatId, patch) => {
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? { ...chat, ...patch, updatedAt: new Date().toISOString() }
          : chat
      )
    );
  }, []);

  const appendMessage = useCallback((chatId, message) => {
    setChats((current) =>
      current.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, message],
              updatedAt: new Date().toISOString(),
            }
          : chat
      )
    );
  }, []);

  const handleNewChat = useCallback(() => {
    const nextChat = createEmptyChat();
    setChats((current) => [nextChat, ...current]);
    setActiveChatId(nextChat.id);
    setInputValue("");
    setSidebarOpen(false);
  }, []);

  const handleSelectChat = useCallback((chatId) => {
    setActiveChatId(chatId);
    setSidebarOpen(false);
  }, []);

  const handleDeleteChat = useCallback(
    (chatId) => {
      setChats((current) => {
        const updated = current.filter((chat) => chat.id !== chatId);

        if (updated.length === 0) {
          const nextChat = createEmptyChat();
          setActiveChatId(nextChat.id);
          return [nextChat];
        }

        if (chatId === activeChatId) {
          setActiveChatId(updated[0].id);
        }

        return updated;
      });

      showToast("Conversation removed", "info");
    },
    [activeChatId, showToast]
  );

  const handleClearChat = useCallback(() => {
    if (!activeChat) {
      return;
    }

    replaceChatMessages(activeChat.id, []);
    updateChat(activeChat.id, { title: "New chat" });
    setInputValue("");
    showToast("Chat cleared");
  }, [activeChat, replaceChatMessages, updateChat, showToast]);

  const handleToggleDarkMode = useCallback(() => {
    setDarkMode((current) => {
      const next = !current;
      showToast(`Switched to ${next ? "dark" : "light"} mode`);
      return next;
    });
  }, [showToast]);

  const runGemini = useCallback(
    async (prompt, chatId) => {
      setIsLoading(true);
      setIsTyping(true);

      try {
        const response = await askGemini(prompt);
        appendMessage(chatId, {
          id: createId(),
          role: "assistant",
          text: response,
          createdAt: new Date().toISOString(),
        });
      } catch {
        appendMessage(chatId, {
          id: createId(),
          role: "assistant",
          text: "Sorry, JAY-bot could not generate a response. Please try again.",
          createdAt: new Date().toISOString(),
        });
        showToast("JAY-bot request failed", "danger");
      } finally {
        setIsLoading(false);
        setIsTyping(false);
      }
    },
    [appendMessage, showToast]
  );

  const handleSendMessage = useCallback(async () => {
    const prompt = inputValue.trim();
    if (!prompt || isLoading || !activeChat?.id) {
      return;
    }

    const userMessage = {
      id: createId(),
      role: "user",
      text: prompt,
      createdAt: new Date().toISOString(),
    };

    appendMessage(activeChat.id, userMessage);
    setInputValue("");

    if (activeChat.title === "New chat") {
      updateChat(activeChat.id, { title: formatTitle(prompt) });
    }

    await runGemini(prompt, activeChat.id);
  }, [activeChat, inputValue, isLoading, appendMessage, runGemini, updateChat]);

  const handleRegenerate = useCallback(async () => {
    if (!activeChat || isLoading) {
      return;
    }

    const previousMessages = [...activeChat.messages];
    const lastUserMessage = [...previousMessages]
      .reverse()
      .find((message) => message.role === "user");

    if (!lastUserMessage) {
      showToast("There is no prompt to regenerate", "warning");
      return;
    }

    const trimmedMessages = previousMessages.filter(
      (message, index) => index !== previousMessages.length - 1 || message.role !== "assistant"
    );

    replaceChatMessages(activeChat.id, trimmedMessages);
    await runGemini(lastUserMessage.text, activeChat.id);
  }, [activeChat, isLoading, replaceChatMessages, runGemini, showToast]);

  const handleCopyText = useCallback(
    (text) => {
      if (!text) {
        return;
      }

      navigator.clipboard
        .writeText(text)
        .then(() => showToast("Copied to clipboard"))
        .catch(() => showToast("Clipboard not available", "warning"));
    },
    [showToast]
  );

  const handleSuggestedPrompt = useCallback(
    (prompt) => {
      setInputValue(prompt);
      showToast("Prompt added to input");
    },
    [showToast]
  );

  const handleSearchTerm = useCallback((value) => {
    setSearchTerm(value);
  }, []);

  const toggleSidebar = useCallback(() => {
    setSidebarOpen((current) => !current);
  }, []);

  const closeSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return {
    chats: filteredChats,
    activeChat,
    inputValue,
    setInputValue,
    searchTerm,
    setSearchTerm: handleSearchTerm,
    darkMode,
    isLoading,
    isTyping,
    toasts,
    sidebarOpen,
    promptSuggestions,
    handleNewChat,
    handleSelectChat,
    handleDeleteChat,
    handleClearChat,
    handleToggleDarkMode,
    handleSendMessage,
    handleRegenerate,
    handleCopyText,
    handleSuggestedPrompt,
    toggleSidebar,
    closeSidebar,
    showToast,
    closeToast,
  };
}
