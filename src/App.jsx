import { useEffect } from "react";
import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import { useChat } from "./hooks/useChat";
import "./styles/chatbot.css";

function App() {
  const {
    chats,
    activeChat,
    inputValue,
    setInputValue,
    searchTerm,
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
    setSearchTerm,
    closeToast,
    showToast,
  } = useChat();

  useEffect(() => {
    document.body.classList.toggle("theme-dark", darkMode);
    document.body.classList.toggle("theme-light", !darkMode);
  }, [darkMode]);

  const handleInputKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className={darkMode ? "app-shell theme-dark" : "app-shell theme-light"}>
      <div className="app-container">
        <Sidebar
          chats={chats}
          activeChatId={activeChat?.id}
          searchTerm={searchTerm}
          onSearch={setSearchTerm}
          onSelectChat={handleSelectChat}
          onDeleteChat={handleDeleteChat}
          onNewChat={handleNewChat}
          onToggleDarkMode={handleToggleDarkMode}
          darkMode={darkMode}
          onOpenSettings={() => showToast("Settings are not available yet", "info")}
          isOpen={sidebarOpen}
          onClose={closeSidebar}
        />

        <main className="main-panel">
          <ChatWindow
            activeChat={activeChat}
            inputValue={inputValue}
            setInputValue={setInputValue}
            onInputKeyDown={handleInputKeyDown}
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            isTyping={isTyping}
            onRegenerate={handleRegenerate}
            onCopyText={handleCopyText}
            onClearChat={handleClearChat}
            onNewChat={handleNewChat}
            promptSuggestions={promptSuggestions}
            onSuggestedPrompt={handleSuggestedPrompt}
            onToggleSidebar={toggleSidebar}
          />
        </main>
      </div>

      <div className="toast-portal">
        {toasts.map((toast) => (
          <div key={toast.id} className={`app-toast toast-${toast.variant}`}>
            <div>{toast.text}</div>
            <button type="button" className="toast-close" onClick={() => closeToast(toast.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
