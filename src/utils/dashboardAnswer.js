function includesAny(text, words) {
  return words.some((word) => text.includes(word));
}

function formatArticleList(articles, includeSummary = false) {
  if (!articles || articles.length === 0) {
    return "I do not have that information in the dashboard data.";
  }

  return articles
    .slice(0, 5)
    .map((article, index) => {
      if (includeSummary) {
        return `${index + 1}. ${article.title} - ${article.description}`;
      }

      return `${index + 1}. ${article.title} (${article.source})`;
    })
    .join("\n");
}

export function getDashboardAnswer(question, dashboardData) {
  const lowerQuestion = question.toLowerCase();
  const position = dashboardData.currentPosition;
  const astronauts = dashboardData.astronauts?.people || [];
  const articles = dashboardData.newsArticles || [];

  if (
    lowerQuestion.includes("mission assistant online") ||
    includesAny(lowerQuestion, ["help", "what can you", "what do you do"])
  ) {
    return "I can answer questions about the current ISS location, ISS speed, astronauts in space, and the news articles currently loaded in this dashboard.";
  }

  if (includesAny(lowerQuestion, ["where", "location", "latitude", "longitude"])) {
    if (!position) {
      return "I do not have that information in the dashboard data.";
    }

    return [
      "The ISS location currently shown in the dashboard is:",
      `Latitude: ${position.lat.toFixed(4)}`,
      `Longitude: ${position.lng.toFixed(4)}`,
      `Nearest location: ${dashboardData.locationName || "Over ocean / remote area"}`
    ].join("\n");
  }

  if (lowerQuestion.includes("speed")) {
    if (!dashboardData.speed) {
      return "I do not have that information in the dashboard data.";
    }

    return `The ISS speed currently shown in the dashboard is about ${Math.round(
      dashboardData.speed
    ).toLocaleString()} km/h.`;
  }

  if (includesAny(lowerQuestion, ["astronaut", "crew", "people in space"])) {
    if (astronauts.length === 0) {
      return "I do not have that information in the dashboard data.";
    }

    return [
      `There are ${dashboardData.astronauts.total || astronauts.length} people in space in the dashboard data:`,
      ...astronauts.map((person) => `- ${person.name} on ${person.craft || "unknown craft"}`)
    ].join("\n");
  }

  if (includesAny(lowerQuestion, ["how many news", "number of news", "news count"])) {
    return `There are ${articles.length} news articles currently loaded in the dashboard.`;
  }

  if (includesAny(lowerQuestion, ["summary", "summaries", "summarize"])) {
    return formatArticleList(articles, true);
  }

  if (includesAny(lowerQuestion, ["news", "article", "headline", "headlines"])) {
    return formatArticleList(articles);
  }

  return "";
}
