// Course API service: every request for course data goes through here.
// Courses live in db.json under "courses" and are served by JSON Server (`npm run api`):
//   GET /courses       → all courses
//   GET /courses/:id   → one course (404 when the id does not exist)
import { request } from "./api";

// GET /courses
export function getCourses(options) {
  return request("/courses", options);
}

// GET /courses/:id
// Resolves to the course object, or `null` when the server answers 404 (unknown id),
// so the page can show a "course not found" message instead of a generic error.
export async function getCourseById(id, options) {
  try {
    return await request(`/courses/${encodeURIComponent(id)}`, options);
  } catch (error) {
    if (error.status === 404) return null;
    throw error;
  }
}
