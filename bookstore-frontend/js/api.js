const BASE_URL = "http://localhost:8080/api";

async function apiRequest(endpoint, method = "GET", data = null) {
  const options = {
    method,
    headers: { "Content-Type": "application/json" }
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  const response = await fetch(BASE_URL + endpoint, options);

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch {
    return text; // for plain text responses like checkout
  }
}
