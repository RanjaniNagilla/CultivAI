import { useState } from "react";
import { MessageCircle, Send, Sprout } from "lucide-react";
import advisoryService from "../services/advisoryService";

export default function Chatbot() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const send = async (e) => {
    e.preventDefault();
    const question = message.trim();

    if (!question || loading) return;

    setMessages(previous => [
      ...previous,
      { role: "user", text: question }
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await advisoryService.askAssistant(question);
      const answer = response.data.answer;

      if (!answer) {
        throw new Error("The AI service did not return an answer.");
      }

      setMessages(previous => [
        ...previous,
        { role: "assistant", text: answer }
      ]);
    } catch (err) {
      setMessages(previous => [
        ...previous,
        {
          role: "assistant",
          text: err.response?.data?.message ||
            "The AI assistant is currently unavailable. Please try again later."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container chatbot-page">
      <div className="page-title">
        <span className="eyebrow">YOUR FARMING COMPANION</span>
        <h1>AI Farming Assistant</h1>
        <p>Ask questions about crops, soil, irrigation and farming practices.</p>
      </div>

      <div className="chat-card">
        <div className="chat-header">
          <div className="chat-avatar"><Sprout /></div>
          <div>
            <strong>CultivAI Assistant</strong>
            <small>Agricultural information assistant</small>
          </div>
        </div>

        <div className="chat-messages">
          {messages.length === 0 && (
            <div className="chat-empty">
              <MessageCircle size={42} />
              <h3>How can I help with your farm?</h3>
              <p>Ask a question to begin the conversation.</p>
            </div>
          )}

          {messages.map((item, index) => (
            <div className={`chat-message ${item.role}`} key={index}>
              {item.text}
            </div>
          ))}

          {loading && <div className="chat-message assistant">Thinking...</div>}
        </div>

        <form className="chat-input" onSubmit={send}>
          <input
            placeholder="Ask an agricultural question..."
            value={message}
            onChange={e => setMessage(e.target.value)}
          />
          <button className="primary-button" disabled={loading || !message.trim()}>
            <Send size={18} />
          </button>
        </form>
      </div>
    </div>
  );
}