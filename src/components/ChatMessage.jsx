function ChatMessage({ message }) {
  const isUser = message.sender === "user";

  return (
    <article className={`chat-message ${isUser ? "chat-message-user" : "chat-message-ai"}`}>
      <div className="chat-bubble">
        <p>{message.text}</p>
        <time>{message.time}</time>
      </div>
    </article>
  );
}

export default ChatMessage;
