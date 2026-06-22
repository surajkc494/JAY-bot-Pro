import { FiSettings, FiPlus, FiTrash2, FiMenu } from "react-icons/fi";

export default function Header({ title, onToggleSidebar, onNewChat, onClearChat, isLoading }) {
  return (
    <header className="chat-header d-flex align-items-center justify-content-between mb-2">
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
  <button type="button" className="btn btn-outline-secondary btn-sm d-flex align-items-center" onClick={onNewChat}>
    <FiPlus className="d-md-inline me-md-1" />
    <span className="d-none d-md-inline">New</span>
  </button>

  <button type="button" className="btn btn-outline-secondary btn-sm d-flex align-items-center" onClick={onClearChat}>
    <FiTrash2 className="d-md-inline me-md-1" />
    <span className="d-none d-md-inline">Clear</span>
  </button>

  <button type="button" className="btn btn-outline-secondary btn-sm d-flex align-items-center" onClick={onToggleSidebar}>
    <FiSettings className="d-md-inline me-md-1" />
    <span className="d-none d-md-inline">{isLoading ? "Busy" : "Settings"}</span>
  </button>
</div>
    </header>
  );
}
