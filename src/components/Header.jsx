import { FiSettings, FiPlus, FiTrash2, FiMenu } from "react-icons/fi";

export default function Header({ title, onToggleSidebar, onNewChat, onClearChat, isLoading }) {
  return (
    <header className="chat-header d-flex align-items-center justify-content-between mb-3">
      <div className="d-flex align-items-center gap-3">
        <button type="button" className="btn btn-icon d-lg-none" onClick={onToggleSidebar}>
          <FiMenu />
        </button>
        <div>
          <div className="chat-heading">{title}</div>
          <div className="chat-subtitle">AI assistant for every conversation</div>
        </div>
      </div>

      <div className="chat-actions d-flex align-items-center gap-2">
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onNewChat}>
          <FiPlus className="me-1" /> New
        </button>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onClearChat}>
          <FiTrash2 className="me-1" /> Clear
        </button>
        <button type="button" className="btn btn-outline-secondary btn-sm" onClick={onToggleSidebar}>
          <FiSettings className="me-1" /> {isLoading ? "Busy" : "Settings"}
        </button>
      </div>
    </header>
  );
}
