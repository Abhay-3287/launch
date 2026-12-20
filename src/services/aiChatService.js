const API_URL = "http://localhost:5000/api/ai/chat";

export async function sendAIChatMessage({
  question,
  region,
  planDetails,
  history,
}) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question,
      region,
      planDetails,
      history,
    }),
  });

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to get AI response.");
  }

  return data.answer;
}
