import MessageBubble from "./MessageBubble";

export default function ChatWindow({
  isOpen,
  messages,
  input,
  onInput,
  onSend,
  loading,
  onClose,
  messageListRef,
}) {
  return (
    <div className={`chat-window-wrapper ${isOpen ? "open" : ""}`}>
      <div className="chat-window">
        <div className="chat-header">
          <div>
            <h3>Chatbot</h3>
            <p>Ask me anything.</p>
          </div>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="message-list" ref={messageListRef}>
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              sender={message.sender}
              text={message.text}
            />
          ))}
        </div>

        <div className="chat-footer">
          <input
            value={input}
            onChange={(e) => onInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                onSend();
              }
            }}
            placeholder="Type a message..."
            disabled={loading}
          />
          <button
            className="send-button"
            onClick={onSend}
            disabled={loading || !input.trim()}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
}
