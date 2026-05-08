function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === "dark";

  return (
    <button
      className="theme-toggle"
      onClick={onToggle}
      aria-label="Toggle dark and light mode"
      title="Toggle theme"
    >
      <span className="theme-toggle-track">
        <span className={`theme-toggle-dot ${isDark ? "move-right" : ""}`}>
          {isDark ? "☾" : "☀"}
        </span>
      </span>
    </button>
  );
}

export default ThemeToggle;
