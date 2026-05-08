const CHAT_HISTORY_KEY = "mission-control-chat-history";
const MAX_MESSAGES = 30;

export function loadChatHistory() {
  const savedHistory = localStorage.getItem(CHAT_HISTORY_KEY);

  if (!savedHistory) {
    return [];
  }

  try {
    const parsedHistory = JSON.parse(savedHistory);
    return Array.isArray(parsedHistory) ? parsedHistory.slice(-MAX_MESSAGES) : [];
  } catch {
    localStorage.removeItem(CHAT_HISTORY_KEY);
    return [];
  }
}

export function saveChatHistory(messages) {
  // Keep only the last 30 messages so localStorage stays small and fast.
  const limitedMessages = messages.slice(-MAX_MESSAGES);
  localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(limitedMessages));
  return limitedMessages;
}

export function clearChatHistory() {
  localStorage.removeItem(CHAT_HISTORY_KEY);
}
