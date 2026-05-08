function ChatbotButton({ isOpen, onClick }) {
  return (
    <button
      className={`chatbot-button ${isOpen ? "chatbot-button-open" : ""}`}
      onClick={onClick}
      aria-label={isOpen ? "Close AI assistant" : "Open AI assistant"}
      title={isOpen ? "Close AI assistant" : "Open AI assistant"}
    >
      AI
    </button>
  );
}

export default ChatbotButton;
