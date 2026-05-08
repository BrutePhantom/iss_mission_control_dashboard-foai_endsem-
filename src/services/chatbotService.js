import { buildPrompt, getRestrictedReply, isDashboardQuestion } from "../utils/buildPrompt.js";
import { getDashboardAnswer } from "../utils/dashboardAnswer.js";

const HF_API_URL =
  "https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2";

function cleanGeneratedText(text) {
  return text
    .replace(/\[\/?INST\]/g, "")
    .replace(/^Assistant:/i, "")
    .trim();
}

export async function askDashboardAssistant(question, dashboardData) {
  const hfApiKey = import.meta.env.VITE_HF_API_KEY;

  if (!isDashboardQuestion(question)) {
    return getRestrictedReply();
  }

  const localAnswer = getDashboardAnswer(question, dashboardData);

  if (localAnswer) {
    return localAnswer;
  }

  if (!hfApiKey || hfApiKey === "your_huggingface_api_key") {
    throw new Error("Add your Hugging Face API key to .env as VITE_HF_API_KEY.");
  }

  const prompt = buildPrompt(question, dashboardData);

  let response;

  try {
    response = await fetch(HF_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${hfApiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 180,
          temperature: 0.2,
          return_full_text: false
        }
      })
    });
  } catch {
    throw new Error("AI service temporarily unavailable.");
  }

  if (response.status === 429) {
    throw new Error("AI rate limit reached. Please try again soon.");
  }

  if (!response.ok) {
    const fallbackAnswer = getDashboardAnswer("help", dashboardData);
    return `${fallbackAnswer}\n\nThe AI wording service is temporarily unavailable, so I answered with the dashboard data directly.`;
  }

  const data = await response.json();

  if (data.error) {
    const fallbackAnswer = getDashboardAnswer("help", dashboardData);
    return `${fallbackAnswer}\n\nThe AI wording service is temporarily unavailable, so I answered with the dashboard data directly.`;
  }

  const generatedText = Array.isArray(data)
    ? data[0]?.generated_text
    : data.generated_text;

  if (!generatedText) {
    throw new Error("AI returned an empty response.");
  }

  return cleanGeneratedText(generatedText);
}
