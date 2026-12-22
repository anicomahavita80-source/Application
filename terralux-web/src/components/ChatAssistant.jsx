
import { useState } from "react";
import "../styles/ChatAssistant.css";

function ChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSend = (event) => {
    event.preventDefault();

    if (!message.trim()) return;

    // L'envoi au véritable assistant IA sera connecté à l'API plus tard.
    setMessage("");
  };

  return (
    <div className="chat-assistant">
      {isOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div>
              <h3>TerraLux Assistant</h3>
              <span>Votre assistant agricole intelligent</span>
            </div>

            <button onClick={() => setIsOpen(false)}>
              ×
            </button>
          </div>

          <div className="chat-messages">
            <div className="assistant-message">
              Bonjour ! Je suis votre assistant TerraLux AI.
              Comment puis-je vous aider aujourd'hui ?
            </div>
          </div>

          <form className="chat-input" onSubmit={handleSend}>
            <input
              type="text"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Écrivez votre message..."
            />

            <button type="submit" aria-label="Envoyer">
              ➤
            </button>
          </form>
        </div>
      )}

      <button
        className="chat-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Ouvrir l'assistant"
      >
        {isOpen ? "×" : "✦"}
      </button>
    </div>
  );
}

export default ChatAssistant;
