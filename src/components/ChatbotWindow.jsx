import { useEffect, useMemo, useRef, useState } from "react";
import { askDashboardAssistant } from "../services/chatbotService.js";
import { clearChatHistory, loadChatHistory, saveChatHistory } from "../utils/saveChatHistory.js";
import ChatInput from "./ChatInput.jsx";
import ChatMessage from "./ChatMessage.jsx";
import ClearChatButton from "./ClearChatButton.jsx";
import { showErrorToast, showInfoToast, showSuccessToast } from "./ToastMessage.jsx";
import TypingIndicator from "./TypingIndicator.jsx";

function getCurrentTime() {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function ChatbotWindow({ isOpen, onClose, dashboardData }) {
  const [messages, setMessages] = useState(() => loadChatHistory());
  const [isLoading, setIsLoading] = useState(false);
  const messageEndRef = useRef(null);

  const introMessage = useMemo(
    () => ({
      sender: "ai",
      text: "Mission assistant online. Ask me about the ISS, astronauts, or the news articles currently loaded in this dashboard.",
      time: getCurrentTime()
    }),
    []
  );

  useEffect(() => {
    if (messages.length === 0) {
      const savedMessages = saveChatHistory([introMessage]);
      setMessages(savedMessages);
    }
  }, [introMessage, messages.length]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  function updateMessages(nextMessages) {
    const savedMessages = saveChatHistory(nextMessages);
    setMessages(savedMessages);
  }

  async function handleSend(text) {
    const userMessage = {
      sender: "user",
      text,
      time: getCurrentTime()
    };

    const nextMessages = [...messages, userMessage];
    updateMessages(nextMessages);
    setIsLoading(true);
    showInfoToast("Message sent");

    try {
      const aiText = await askDashboardAssistant(text, dashboardData);
      updateMessages([
        ...nextMessages,
        {
          sender: "ai",
          text: aiText,
          time: getCurrentTime()
        }
      ]);
    } catch (error) {
      const errorText = error.message || "AI service temporarily unavailable.";
      showErrorToast("AI service unavailable");
      updateMessages([
        ...nextMessages,
        {
          sender: "ai",
          text: errorText,
          time: getCurrentTime()
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleClearChat() {
    clearChatHistory();
    const savedMessages = saveChatHistory([introMessage]);
    setMessages(savedMessages);
    showSuccessToast("Chat cleared");
  }

  if (!isOpen) {
    return null;
  }

  return (
    <section className="chatbot-window" aria-label="AI dashboard assistant">
      <header className="chatbot-header">
        <div>
          <p className="eyebrow">Part 3: AI Chatbot</p>
          <h2>Dashboard Assistant</h2>
        </div>
        <div className="chatbot-header-actions">
          <ClearChatButton onClear={handleClearChat} />
          <button className="chat-close-button" onClick={onClose} aria-label="Close chat">
            x
          </button>
        </div>
      </header>

      <div className="chatbot-scope-note">
        Answers are restricted to current ISS, astronaut, and news dashboard data.
      </div>

      <div className="chat-messages">
        {messages.map((message, index) => (
          <ChatMessage message={message} key={`${message.sender}-${message.time}-${index}`} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messageEndRef}></div>
      </div>

      <ChatInput onSend={handleSend} isLoading={isLoading} />
    </section>
  );
}

export default ChatbotWindow;
