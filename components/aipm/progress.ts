import { useSyncExternalStore } from 'react';

// PM → AI PM progress, kept in this browser only (like personal notes). Keys are day numbers as strings.
const STORAGE_KEY = 'aipm_course_v1';

export interface AiPmProgress {
  done: string[]; // days marked done
  quizPassed: Record<string, boolean>; // quizzes are optional
  bookmarks: string[];
  videosDone: Record<string, boolean>; // "day:videoId" -> marked complete
}

const empty: AiPmProgress = { done: [], quizPassed: {}, bookmarks: [], videosDone: {} };

const load = (): AiPmProgress => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...empty, ...JSON.parse(raw) } : empty;
  } catch {
    return empty;
  }
};

let state: AiPmProgress = typeof window === 'undefined' ? empty : load();
const listeners = new Set<() => void>();

const save = (next: AiPmProgress) => {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage blocked (private window): progress lasts for this visit only.
  }
  listeners.forEach((l) => l());
};

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

const toggleIn = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export const useAiPmProgress = () => {
  const progress = useSyncExternalStore(subscribe, () => state, () => empty);
  return {
    progress,
    isDone: (day: number) => progress.done.includes(String(day)),
    isBookmarked: (day: number) => progress.bookmarks.includes(String(day)),
    quizPassed: (day: number) => !!progress.quizPassed[String(day)],
    passQuiz: (day: number) => save({ ...state, quizPassed: { ...state.quizPassed, [String(day)]: true } }),
    toggleDone: (day: number) => save({ ...state, done: toggleIn(state.done, String(day)) }),
    toggleBookmark: (day: number) => save({ ...state, bookmarks: toggleIn(state.bookmarks, String(day)) }),
    toggleVideo: (key: string) => save({ ...state, videosDone: { ...state.videosDone, [key]: !state.videosDone[key] } }),
  };
};
