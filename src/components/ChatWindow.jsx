import { useEffect, useRef } from "react";
import Header from "./Header";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";
import TypingIndicator from "./TypingIndicator";

export default function ChatWindow({
  activeChat,
  inputValue,
  setInputValue,
  onInputKeyDown,
  onSendMessage,
  isLoading,
  isTyping,
  onRegenerate,
  onCopyText,
  onClearChat,
  onNewChat,
  promptSuggestions,
  onSuggestedPrompt,
  onToggleSidebar,
}) {
  const scrollRef = useRef(null);
  const hasMessages = activeChat?.messages?.length > 0;

  useEffect(() => {
    if (!scrollRef.current) {
      return;
    }

    scrollRef.current.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [activeChat?.messages?.length, isTyping]);

  return (
    <div className="chat-window">
      <Header
        title={activeChat?.title || "JAY-bot AI Chat"}
        onToggleSidebar={onToggleSidebar}
        onNewChat={onNewChat}
        onClearChat={onClearChat}
        isLoading={isLoading}
      />

      <div className="chat-content">
        {!hasMessages ? (
          <section className="welcome-screen h-100 d-flex flex-column justify-content-center align-items-center text-center px-4">
<div className="welcome-badge">Welcome to JAY-bot</div>
              <h2 className="welcome-title">Ask anything, instantly.</h2>
              <p className="welcome-copy mb-2">
                Start a new conversation or choose one of the polished prompts below to see JAY-bot in action.
            </p>

            <div className="suggestion-grid d-none d-sm-grid">
              {promptSuggestions.map((item) => (
                <button
                  key={item.title}
                  type="button"
                  className="prompt-card"
                  onClick={() => onSuggestedPrompt(item.prompt)}
                >
                  <div className="prompt-label">{item.title}</div>
                  <p className="d-none d-sm-block">{item.prompt}</p>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <div className="message-panel">
            <div className="message-list">
              {activeChat.messages.map((message) => (
                <MessageBubble
                  key={message.id}
                  message={message}
                  onCopy={onCopyText}
                  onRegenerate={message.role === "assistant" ? onRegenerate : undefined}
                />
              ))}
              {isTyping && <TypingIndicator />}
              <div ref={scrollRef} />
            </div>
          </div>
        )}

        {isLoading && hasMessages ? (
          <div className="loading-banner d-flex align-items-center justify-content-center gap-2">
            <div className="spinner-border spinner-border-sm text-primary" role="status" />
            JAY-bot is composing your reply...
          </div>
        ) : null}
      </div>

      <ChatInput
        value={inputValue}
        onChange={(value) => setInputValue(value)}
        onKeyDown={onInputKeyDown}
        onSend={onSendMessage}
        isDisabled={isLoading}
      />
    </div>
  );
}
