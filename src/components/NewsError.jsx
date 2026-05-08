function NewsError({ message, onRetry }) {
  return (
    <div className="news-error" role="alert">
      <div>
        <p className="eyebrow">News uplink paused</p>
        <h3>{message || "Unable to fetch latest news."}</h3>
      </div>

      <button className="secondary-button" onClick={onRetry}>
        Retry News
      </button>
    </div>
  );
}

export default NewsError;
