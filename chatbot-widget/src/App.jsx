import { useState, useEffect, useRef } from "react";
import ChatButton from "./components/ChatButton";
import ChatWindow from "./components/ChatWindow";

const initialMessages = [
  {
    id: "welcome",
    sender: "bot",
    text: "Hi there! Send a message and I will reply.",
  },
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messageListRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    const container = messageListRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, isOpen]);

  const addMessage = (message) => {
    setMessages((prev) => [...prev, message]);
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    const userMessage = {
      id: `user_${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    addMessage(userMessage);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ botId: "client_123", message : trimmed }),
      });

      const data = await response.json();
      console.log("Chatbot reply:", data);
      const replyText = data.reply || "Sorry, I could not fetch a reply.";

      addMessage({
        id: `bot_${Date.now()}`,
        sender: "bot",
        text: replyText,
      });
    } catch (error) {
      addMessage({
        id: `bot_error_${Date.now()}`,
        sender: "bot",
        text: "Unable to reach the chatbot server. Please try again later.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ChatButton isOpen={isOpen} onToggle={() => setIsOpen((open) => !open)} />
      <ChatWindow
        isOpen={isOpen}
        messages={messages}
        input={input}
        onInput={setInput}
        onSend={handleSend}
        loading={loading}
        onClose={() => setIsOpen(false)}
        messageListRef={messageListRef}
      />
    </>
  );
}
