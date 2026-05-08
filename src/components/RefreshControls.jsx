function RefreshControls({ autoRefresh, onToggleAutoRefresh, onManualRefresh, isLoading }) {
  return (
    <div className="refresh-controls">
      <button className="primary-button" onClick={onManualRefresh} disabled={isLoading}>
        {isLoading ? "Refreshing..." : "Refresh ISS"}
      </button>

      <label className="switch-label">
        <input
          type="checkbox"
          checked={autoRefresh}
          onChange={onToggleAutoRefresh}
        />
        <span className="switch-slider"></span>
        <span>Auto-refresh</span>
      </label>
    </div>
  );
}

export default RefreshControls;
