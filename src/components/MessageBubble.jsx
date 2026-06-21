import { useMemo } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";
import { FiCopy, FiRefreshCcw } from "react-icons/fi";
import { AiOutlineRobot } from "react-icons/ai";

export default function MessageBubble({ message, onCopy, onRegenerate }) {
  const formattedTime = useMemo(() => {
    return new Date(message.createdAt).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }, [message.createdAt]);

  const CodeBlock = ({ inline, className, children, ...props }) => {
    const codeText = String(children).replace(/\n$/, "");
    const language = /language-(\w+)/.exec(className || "")?.[1] || "text";

    const handleCopyCode = () => {
      navigator.clipboard.writeText(codeText).then(() => onCopy(codeText));
    };

    if (inline) {
      return <code className="markdown-inline-code" {...props}>{children}</code>;
    }

    return (
      <div className="code-block">
        <div className="code-block-header">
          <span>{language.toUpperCase()}</span>
          <button type="button" className="code-copy" onClick={handleCopyCode}>
            Copy
          </button>
        </div>
        <SyntaxHighlighter style={oneDark} language={language} PreTag="div" {...props}>
          {codeText}
        </SyntaxHighlighter>
      </div>
    );
  };

  const handleCopyText = () => {
    onCopy(message.text);
  };

  return (
    <div className={`message-row ${message.role}`}>
      {message.role === "assistant" ? (
        <div className="avatar">
          <AiOutlineRobot />
        </div>
      ) : null}

      <div className={`message-bubble ${message.role}`}>
        <div className="message-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ code: CodeBlock }}>
            {message.text}
          </ReactMarkdown>
        </div>

        <div className="message-footer d-flex align-items-center justify-content-between">
          <span className="message-time">{formattedTime}</span>
          <div className="message-actions d-flex gap-2">
            {message.role === "assistant" && onRegenerate ? (
              <button
                type="button"
                className="btn btn-link btn-sm text-secondary"
                onClick={onRegenerate}
              >
                <FiRefreshCcw className="me-1" /> Regenerate
              </button>
            ) : null}
            <button
              type="button"
              className="btn btn-link btn-sm text-secondary"
              onClick={handleCopyText}
            >
              <FiCopy className="me-1" /> Copy
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
