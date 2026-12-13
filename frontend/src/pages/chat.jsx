
import { useState } from "react";
import Message from "../components/Message";
import Sidebar from "../components/Sidebar";
import "./chat.css";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(e) {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setMessage("");
    setError("");
    setIsLoading(true);

    try {
      // Temporary AI response delay
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const aiMessage = {
        id: Date.now() + 1,
        text: "This is a temporary AI response. Backend integration will come later!",
        sender: "ai",
      };

      setMessages((previous) => [...previous, aiMessage]);

    } catch {
      setError("Something went wrong. Please try again.");

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="chat-container">
      <Sidebar />

      <main className="chat-main">
        <header className="chat-header">
          <h2>AI Assistant</h2>
          <p>Your intelligent AI workspace</p>
        </header>

        <section className="chat-messages">
          {messages.length === 0 ? (
            <div className="chat-welcome">
              <h1>How can I help you today?</h1>
              <p>Start a conversation with your AI assistant.</p>
            </div>
          ) : (
            messages.map((msg) => (
              <Message
                key={msg.id}
                text={msg.text}
                sender={msg.sender}
              />
            ))
          )}

          {isLoading && <p>AI is thinking...</p>}

          {error && <p className="chat-error">{error}</p>}
        </section>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Message your AI assistant..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit" disabled={!message.trim() || isLoading}>
            {isLoading ? "Thinking..." : "Send"}
          </button>
        </form>
      </main>
    </div>
  );
}

export default Chat;
