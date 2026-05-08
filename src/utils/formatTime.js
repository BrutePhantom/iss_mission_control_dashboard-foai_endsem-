export function formatTime(unixSeconds) {
  if (!unixSeconds) {
    return "Waiting for signal";
  }

  return new Date(unixSeconds * 1000).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

export function formatFullDateTime(unixSeconds) {
  if (!unixSeconds) {
    return "Unknown time";
  }

  return new Date(unixSeconds * 1000).toLocaleString();
}
