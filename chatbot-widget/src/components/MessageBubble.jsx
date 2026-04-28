export default function MessageBubble({ sender, text }) {
  return (
    <div
      className={`message-bubble ${sender === "user" ? "message-user" : "message-bot"}`}
    >
      <p>{text}</p>
    </div>
  );
}
