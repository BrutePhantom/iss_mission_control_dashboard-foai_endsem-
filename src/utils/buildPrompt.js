const RESTRICTED_REPLY =
  "I can only answer questions related to the ISS dashboard and news data currently available.";

const DASHBOARD_KEYWORDS = [
  "iss",
  "space station",
  "latitude",
  "longitude",
  "location",
  "speed",
  "astronaut",
  "crew",
  "space",
  "news",
  "article",
  "headline",
  "summary",
  "source",
  "author",
  "dashboard",
  "mission"
];

export function getRestrictedReply() {
  return RESTRICTED_REPLY;
}

export function isDashboardQuestion(question) {
  const lowerQuestion = question.toLowerCase();
  return DASHBOARD_KEYWORDS.some((keyword) => lowerQuestion.includes(keyword));
}

function formatISSContext(dashboardData) {
  const position = dashboardData.currentPosition;

  return [
    "ISS Location:",
    `Latitude: ${position ? position.lat.toFixed(4) : "Unavailable"}`,
    `Longitude: ${position ? position.lng.toFixed(4) : "Unavailable"}`,
    `Nearest location: ${dashboardData.locationName || "Unavailable"}`,
    "",
    "ISS Speed:",
    dashboardData.speed ? `${Math.round(dashboardData.speed).toLocaleString()} km/h` : "Unavailable",
    "",
    "Tracked ISS Positions:",
    `${dashboardData.trackedCount || 0}`
  ].join("\n");
}

function formatAstronautContext(dashboardData) {
  const people = dashboardData.astronauts?.people || [];

  if (people.length === 0) {
    return "Astronauts:\nNo astronaut data currently available.";
  }

  return [
    "Astronauts:",
    ...people.map((person) => `- ${person.name} on ${person.craft || "unknown craft"}`)
  ].join("\n");
}

function formatNewsContext(dashboardData) {
  const articles = dashboardData.newsArticles || [];

  if (articles.length === 0) {
    return "News Articles:\nNo news articles currently available.";
  }

  return [
    `News Articles Available: ${articles.length}`,
    ...articles.slice(0, 10).map((article, index) =>
      [
        `${index + 1}. ${article.title}`,
        `Source: ${article.source}`,
        `Author: ${article.author}`,
        `Published: ${article.publishedAt || "Unknown date"}`,
        `Summary: ${article.description}`
      ].join("\n")
    )
  ].join("\n\n");
}

export function buildPrompt(question, dashboardData) {
  const dashboardContext = [
    formatISSContext(dashboardData),
    formatAstronautContext(dashboardData),
    formatNewsContext(dashboardData)
  ].join("\n\n");

  // The model receives only dashboard data, not general web context.
  return `[INST]
You are a dashboard assistant inside a NASA-style mission control app.
Only answer using the provided dashboard data.
Never use general internet knowledge.
Never guess or fabricate information.
If the answer is unrelated to the dashboard, say exactly:
"${RESTRICTED_REPLY}"
If dashboard data is missing, say:
"I do not have that information in the dashboard data."

Dashboard Data:
${dashboardContext}

User question:
${question}
[/INST]`;
}
