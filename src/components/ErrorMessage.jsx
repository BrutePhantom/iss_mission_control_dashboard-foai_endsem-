function ErrorMessage({ message, onRetry }) {
  return (
    <div className="error-card" role="alert">
      <div>
        <span className="eyebrow">Signal issue</span>
        <h3>{message || "Unable to fetch ISS data"}</h3>
      </div>

      {onRetry && (
        <button className="secondary-button" onClick={onRetry}>
          Retry
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
