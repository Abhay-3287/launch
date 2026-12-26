const API_URL = "http://localhost:5000/api/ai/chat";

export async function sendAIChatMessage({
  question,
  region,
  planDetails,
  history,
}) {
  let response;

  try {
    response = await fetch(API_URL, {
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
  } catch {
    throw new Error("Unable to reach the Prakriti backend server.");
  }

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid response received from AI service.");
  }

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Unable to get AI response.");
  }

  return data.answer;
}
