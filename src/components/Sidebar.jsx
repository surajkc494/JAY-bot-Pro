import { AiFillRobot, AiOutlinePlus } from "react-icons/ai";
import { FiMoon, FiSearch, FiSettings, FiSun, FiUser, FiTrash2 } from "react-icons/fi";

export default function Sidebar({
  chats,
  activeChatId,
  searchTerm,
  onSearch,
  onSelectChat,
  onDeleteChat,
  onNewChat,
  onToggleDarkMode,
  darkMode,
  onOpenSettings,
  isOpen,
  onClose,
}) {
  return (
    <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
      <div className="sidebar-inner">
        <div className="sidebar-header">
          <div className="brand d-flex align-items-center gap-2 mb-4">
            <span className="brand-icon">
              <AiFillRobot />
            </span>
            <div>
              <h1>JAY-bot Pro</h1>
              <small>AI chat workspace</small>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-primary btn-new-chat w-100 mb-3"
            onClick={onNewChat}
            aria-label="New chat"
          >
            <AiOutlinePlus className="me-2" /> New Chat
          </button>

          <div className="input-group search-box mb-4">
            <span className="input-group-text bg-light border-0">
              <FiSearch />
            </span>
            <input
              className="form-control border-0"
              type="search"
              placeholder="Search chats"
              value={searchTerm}
              onChange={(event) => onSearch(event.target.value)}
              aria-label="Search conversations"
            />
          </div>
        </div>

        <div className="sidebar-body">
          <div className="sidebar-section-title">Recent conversations</div>
          <ul className="chat-list list-unstyled">
            {chats.length === 0 ? (
              <li className="chat-empty">No saved conversations yet.</li>
            ) : (
              chats.map((chat) => (
                <li
                  key={chat.id}
                  className={`chat-item ${chat.id === activeChatId ? "active" : ""}`}
                  onClick={() => onSelectChat(chat.id)}
                  role="button"
                  tabIndex={0}
                >
                  <div>
                    <div className="chat-title">{chat.title}</div>
                    <div className="chat-meta">
                      {chat.messages.length > 0
                        ? new Date(chat.updatedAt).toLocaleDateString(undefined, {
                            month: "short",
                            day: "numeric",
                          })
                        : "New"}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="chat-delete"
                    onClick={(event) => {
                      event.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    aria-label="Delete conversation"
                  >
                    <FiTrash2 />
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>

        <div className="sidebar-footer mt-auto pt-4">
          <div className="settings-row d-flex align-items-center justify-content-between mb-3">
            <button type="button" className="btn btn-link p-0" onClick={onOpenSettings} aria-label="Settings">
              <FiSettings className="me-2" /> Settings
            </button>

            <button
              type="button"
              className="btn btn-icon"
              onClick={onToggleDarkMode}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <FiSun /> : <FiMoon />}
            </button>
          </div>

          <div className="profile-card d-flex align-items-center gap-3">
            <div className="profile-avatar">
              <FiUser />
            </div>
            <div>
              <div className="profile-name">Suraj kumar</div>
              <div className="profile-role">Product designer</div>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-close d-lg-none"
        onClick={onClose}
        aria-label="Close menu"
      >
        ×
      </button>
    </aside>
  );
}
