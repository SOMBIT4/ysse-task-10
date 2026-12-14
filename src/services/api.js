// API service: every HTTP request to the mock REST API (JSON Server) goes through here.
// The data lives in db.json and is served at http://localhost:3000 by `npm run api`.
// Components never import db.json directly — they request it with the Fetch API.

export const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000";

// Optional artificial delay so the loading state can be seen/screenshotted (see .env.example).
const API_DELAY_MS = Number(import.meta.env.VITE_API_DELAY_MS) || 0;

const wait = (ms, signal) =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });

// Sends a GET request and returns the parsed JSON body.
// Throws a user-friendly Error when the server is unreachable or answers with an error status.
export async function request(path, { signal } = {}) {
  if (API_DELAY_MS) await wait(API_DELAY_MS, signal);

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${path}`, { signal });
  } catch (error) {
    // Aborted requests are expected (component unmounted) — let the caller ignore them.
    if (error.name === "AbortError") throw error;
    // fetch() only rejects on network failures, e.g. the API server is not running.
    throw new Error("We couldn't reach the server. Please check your connection and try again.", {
      cause: error,
    });
  }

  // fetch() does NOT reject on HTTP errors (404, 500...), so check `ok` ourselves.
  if (!response.ok) {
    const error = new Error(`The server responded with an error (${response.status}). Please try again.`);
    error.status = response.status; // lets callers treat 404 as "not found" rather than a failure
    throw error;
  }

  return response.json();
}

// GET /notices
export function getNotices(options) {
  return request("/notices", options);
}

// GET /events
export function getEvents(options) {
  return request("/events", options);
}
