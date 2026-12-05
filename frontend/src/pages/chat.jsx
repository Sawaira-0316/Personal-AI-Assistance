
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import "./chat.css";

function Chat() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  function handleSend(e) {
    e.preventDefault();

    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: message,
      sender: "user",
    };

    setMessages((previous) => [...previous, userMessage]);
    setMessage("");

    // Temporary AI response
    const aiMessage = {
      id: Date.now() + 1,
      text: "This is a temporary AI response. Backend integration will come later!",
      sender: "ai",
    };

    setMessages((previous) => [...previous, aiMessage]);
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
              <div
                key={msg.id}
                className={`message ${msg.sender}`}
              >
                <p>{msg.text}</p>
              </div>
            ))
          )}
        </section>

        <form className="chat-input-area" onSubmit={handleSend}>
          <input
            type="text"
            placeholder="Message your AI assistant..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />

          <button type="submit" disabled={!message.trim()}>
            Send
          </button>
        </form>
      </main>
    </div>
  );
}

export default Chat;
