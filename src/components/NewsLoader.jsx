function NewsLoader() {
  return (
    <div className="news-grid" aria-label="Loading news articles">
      {[1, 2, 3].map((item) => (
        <article className="news-card news-skeleton" key={item}>
          <div className="news-skeleton-image"></div>
          <div className="news-card-body">
            <div className="news-skeleton-line wide"></div>
            <div className="news-skeleton-line"></div>
            <div className="news-skeleton-line short"></div>
          </div>
        </article>
      ))}
    </div>
  );
}

export default NewsLoader;
