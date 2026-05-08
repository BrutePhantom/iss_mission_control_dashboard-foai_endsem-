import { useEffect, useMemo, useState } from "react";
import LoadMoreButton from "./LoadMoreButton.jsx";
import NewsCard from "./NewsCard.jsx";
import NewsError from "./NewsError.jsx";
import NewsLoader from "./NewsLoader.jsx";
import NewsSearch from "./NewsSearch.jsx";
import NewsSort from "./NewsSort.jsx";
import { showErrorToast, showInfoToast, showSuccessToast } from "./ToastMessage.jsx";
import { fetchNewsArticles } from "../services/newsService.js";

function NewsSection({ onArticlesChange }) {
  const [searchTerm, setSearchTerm] = useState("space");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("space");
  const [sortBy, setSortBy] = useState("date");
  const [articles, setArticles] = useState([]);
  const [visibleCount, setVisibleCount] = useState(5);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    // Debounce keeps us from calling the API on every single typed character.
    const timeoutId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm.trim() || "space");
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [searchTerm]);

  async function loadNews(forceRefresh = false) {
    setLoading(true);
    setError("");

    try {
      const result = await fetchNewsArticles(debouncedSearchTerm, forceRefresh);
      setArticles(result.articles);
      setVisibleCount(5);

      if (forceRefresh) {
        showSuccessToast("News feed refreshed");
      } else if (!result.fromCache) {
        showInfoToast("Search completed");
      }
    } catch (fetchError) {
      setError(fetchError.message || "Unable to fetch latest news.");
      showErrorToast("News fetch failed");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadNews();
  }, [debouncedSearchTerm]);

  useEffect(() => {
    if (onArticlesChange) {
      onArticlesChange(articles);
    }
  }, [articles, onArticlesChange]);

  const sortedArticles = useMemo(() => {
    const copiedArticles = [...articles];

    if (sortBy === "source") {
      return copiedArticles.sort((a, b) => a.source.localeCompare(b.source));
    }

    return copiedArticles.sort(
      (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
  }, [articles, sortBy]);

  const visibleArticles = sortedArticles.slice(0, visibleCount);
  const hiddenCount = Math.max(sortedArticles.length - visibleCount, 0);

  return (
    <section className="panel news-section">
      <div className="news-section-header">
        <div>
          <p className="eyebrow">Part 2: News Dashboard</p>
          <h2>Mission News Feed</h2>
          <p>Latest space and technology headlines cached for quick mission-room updates.</p>
        </div>

        <button className="primary-button" onClick={() => loadNews(true)} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh News"}
        </button>
      </div>

      <div className="news-toolbar">
        <NewsSearch value={searchTerm} onChange={setSearchTerm} isLoading={loading} />
        <NewsSort value={sortBy} onChange={setSortBy} />
      </div>

      {loading && <NewsLoader />}

      {!loading && error && <NewsError message={error} onRetry={() => loadNews(true)} />}

      {!loading && !error && sortedArticles.length === 0 && (
        <div className="empty-state">No news articles found for this search.</div>
      )}

      {!loading && !error && visibleArticles.length > 0 && (
        <>
          <div className="news-grid">
            {visibleArticles.map((article) => (
              <NewsCard article={article} key={article.id} />
            ))}
          </div>

          <LoadMoreButton
            hiddenCount={hiddenCount}
            onClick={() => setVisibleCount((currentCount) => currentCount + 5)}
          />
        </>
      )}
    </section>
  );
}

export default NewsSection;
