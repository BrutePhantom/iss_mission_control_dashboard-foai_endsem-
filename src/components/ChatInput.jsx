import { useEffect, useRef, useState } from "react";

function ChatInput({ onSend, isLoading }) {
  const [message, setMessage] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleSubmit(event) {
    event.preventDefault();

    if (!message.trim() || isLoading) {
      return;
    }

    onSend(message.trim());
    setMessage("");
  }

  return (
    <form className="chat-input-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask about ISS, astronauts, or news..."
        disabled={isLoading}
      />
      <button className="primary-button" type="submit" disabled={isLoading || !message.trim()}>
        Send
      </button>
    </form>
  );
}

export default ChatInput;
