import { FiSend } from "react-icons/fi";

export default function ChatInput({ value, onChange, onKeyDown, onSend, isDisabled }) {
  return (
    <div className="chat-input-panel">
      <div className="input-compose shadow-sm">
        <textarea
          className="form-control compose-textarea"
          placeholder="Type your message..."
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={onKeyDown}
          rows={1}
          disabled={isDisabled}
        />
        <button
          type="button"
          className="btn btn-primary compose-button"
          onClick={onSend}
          disabled={isDisabled}
        >
          <FiSend className="me-2" /> Send
        </button>
      </div>
    </div>
  );
}
