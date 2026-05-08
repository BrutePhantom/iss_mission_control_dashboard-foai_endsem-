function formatPublishedDate(dateText) {
  if (!dateText) {
    return "Unknown date";
  }

  return new Date(dateText).toLocaleDateString([], {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function NewsCard({ article }) {
  return (
    <article className="news-card">
      {article.imageUrl ? (
        <img src={article.imageUrl} alt="" className="news-image" loading="lazy" />
      ) : (
        <div className="news-image news-image-fallback">
          <span>Mission Feed</span>
        </div>
      )}

      <div className="news-card-body">
        <div className="news-meta">
          <span>{article.source}</span>
          <span>{formatPublishedDate(article.publishedAt)}</span>
        </div>

        <h3>{article.title}</h3>

        <p className="news-author">By {article.author}</p>
        <p className="news-description">{article.description}</p>

        <a
          className="secondary-button read-more-link"
          href={article.url}
          target="_blank"
          rel="noreferrer"
        >
          Read More
        </a>
      </div>
    </article>
  );
}

export default NewsCard;
