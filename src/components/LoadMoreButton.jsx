function LoadMoreButton({ onClick, hiddenCount }) {
  if (hiddenCount <= 0) {
    return null;
  }

  return (
    <div className="load-more-row">
      <button className="primary-button" onClick={onClick}>
        Load More Articles ({hiddenCount})
      </button>
    </div>
  );
}

export default LoadMoreButton;
