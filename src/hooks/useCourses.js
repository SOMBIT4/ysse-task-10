import { useCallback, useEffect, useState } from "react";
import { useFetch } from "./useFetch";
import { getCourseById, getCourses } from "../services/courseApi";

// All courses from GET /courses, with loading / error / retry state.
export function useCourses() {
  const { data, isLoading, error, retry } = useFetch(getCourses);
  return { courses: data, isLoading, error, retry };
}

// One course from GET /courses/:id.
// `course` is null while loading, on error, and when the id does not exist (`notFound`).
export function useCourse(id) {
  const [result, setResult] = useState({ id: null, course: null, error: null });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    getCourseById(id, { signal: controller.signal })
      .then((course) => setResult({ id, course, error: null }))
      .catch((error) => {
        if (error.name !== "AbortError") setResult({ id, course: null, error });
      });

    return () => controller.abort();
  }, [id, reloadKey]);

  const retry = useCallback(() => {
    setResult({ id: null, course: null, error: null });
    setReloadKey((key) => key + 1);
  }, []);

  // A result belongs to the id it was fetched for, so switching courses shows the loader
  // instead of briefly showing the previous course.
  const isLoading = result.id !== id;
  const course = isLoading ? null : result.course;
  const error = isLoading ? null : result.error;
  const notFound = !isLoading && !error && !course;

  return { course, isLoading, error, notFound, retry };
}
