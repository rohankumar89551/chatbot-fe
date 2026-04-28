export default function ChatButton({ isOpen, onToggle }) {
  return (
    <button
      className={`chat-button ${isOpen ? "chat-button-open" : ""}`}
      onClick={onToggle}
    >
      {isOpen ? "Close" : "Chat"}
    </button>
  );
}
