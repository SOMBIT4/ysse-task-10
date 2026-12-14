import { useCallback, useSyncExternalStore } from "react";

// Saved ("bookmarked") course ids, persisted in localStorage so they survive page reloads.
// Implemented as a tiny external store read with useSyncExternalStore, so every component that
// uses the hook (cards, details page, filters) stays in sync without a global state library.
const STORAGE_KEY = "ysse:saved-courses";
const listeners = new Set();
const EMPTY = [];

let cachedRaw;
let cachedIds = EMPTY;

function readIds() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); fall back to an empty list.
  }
  // Return the same array instance while the stored value is unchanged (required by useSyncExternalStore).
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    try {
      const parsed = JSON.parse(raw);
      cachedIds = Array.isArray(parsed) ? parsed.map(String) : EMPTY;
    } catch {
      cachedIds = EMPTY;
    }
  }
  return cachedIds;
}

function writeIds(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    /* ignore quota / privacy errors */
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  // Keep tabs in sync too.
  const onStorage = (event) => event.key === STORAGE_KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useBookmarks() {
  const savedIds = useSyncExternalStore(subscribe, readIds, () => EMPTY);

  const isSaved = useCallback((id) => savedIds.includes(String(id)), [savedIds]);

  const toggleSaved = useCallback((id) => {
    const key = String(id);
    const current = readIds();
    writeIds(current.includes(key) ? current.filter((x) => x !== key) : [...current, key]);
  }, []);

  return { savedIds, isSaved, toggleSaved };
}
