import ThemeToggle from "./ThemeToggle.jsx";

function Navbar({ theme, onThemeToggle, lastUpdated }) {
  return (
    <nav className="navbar">
      <div>
        <p className="eyebrow">Orbital telemetry</p>
        <h1>ISS Mission Control</h1>
      </div>

      <div className="navbar-actions">
        <div className="status-pill">
          <span className="pulse-dot"></span>
          <span>{lastUpdated ? `Updated ${lastUpdated}` : "Awaiting signal"}</span>
        </div>
        <ThemeToggle theme={theme} onToggle={onThemeToggle} />
      </div>
    </nav>
  );
}

export default Navbar;
