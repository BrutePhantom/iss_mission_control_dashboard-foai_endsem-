const NEWS_API_URL = "https://newsapi.org/v2/everything";
const CACHE_MINUTES = 15;
const CACHE_DURATION = CACHE_MINUTES * 60 * 1000;

function getCacheKey(query) {
  return `mission-control-news-${query.toLowerCase().trim()}`;
}

function getSevenDaysAgo() {
  const date = new Date();
  date.setDate(date.getDate() - 7);
  return date.toISOString().split("T")[0];
}

function formatArticle(article, index) {
  return {
    id: article.url || `${article.title}-${index}`,
    title: article.title || "Untitled article",
    source: article.source?.name || "Unknown source",
    author: article.author || "Unknown author",
    publishedAt: article.publishedAt || "",
    description: article.description || "No description available for this article.",
    imageUrl: article.urlToImage || "",
    url: article.url || "#"
  };
}

function readCachedNews(query) {
  const cachedText = localStorage.getItem(getCacheKey(query));

  if (!cachedText) {
    return null;
  }

  try {
    const cachedData = JSON.parse(cachedText);
    const cacheAge = Date.now() - cachedData.timestamp;

    // Cache is valid for 15 minutes. After that, fresh news is requested.
    if (cacheAge < CACHE_DURATION && Array.isArray(cachedData.articles)) {
      return cachedData.articles;
    }
  } catch {
    localStorage.removeItem(getCacheKey(query));
  }

  return null;
}

function saveNewsToCache(query, articles) {
  // Store both articles and the time they were fetched so we can expire them later.
  localStorage.setItem(
    getCacheKey(query),
    JSON.stringify({
      articles,
      timestamp: Date.now()
    })
  );
}

export async function fetchNewsArticles(query = "space", forceRefresh = false) {
  const apiKey = import.meta.env.VITE_NEWS_API_KEY;
  const cleanQuery = query.trim() || "space";

  if (!apiKey || apiKey === "your_api_key_here") {
    throw new Error("Add your NewsAPI key to .env as VITE_NEWS_API_KEY to load live news.");
  }

  if (!forceRefresh) {
    const cachedArticles = readCachedNews(cleanQuery);

    if (cachedArticles) {
      return {
        articles: cachedArticles,
        fromCache: true
      };
    }
  }

  const url = new URL(NEWS_API_URL);
  url.searchParams.set("q", cleanQuery);
  url.searchParams.set("from", getSevenDaysAgo());
  url.searchParams.set("sortBy", "publishedAt");
  url.searchParams.set("pageSize", "10");
  url.searchParams.set("language", "en");
  url.searchParams.set("apiKey", apiKey);

  let response;

  try {
    response = await fetch(url.toString());
  } catch {
    throw new Error("Unable to fetch latest news. Please check your network connection.");
  }

  if (!response.ok) {
    throw new Error("Unable to fetch latest news. NewsAPI returned an error.");
  }

  const data = await response.json();

  if (data.status !== "ok") {
    throw new Error(data.message || "Unable to fetch latest news.");
  }

  const articles = (data.articles || []).slice(0, 10).map(formatArticle);
  saveNewsToCache(cleanQuery, articles);

  return {
    articles,
    fromCache: false
  };
}
