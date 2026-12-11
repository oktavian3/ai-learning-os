"use client";

import { useCallback, useSyncExternalStore } from "react";

export interface LastVisited {
  moduleSlug: string;
  lessonSlug: string;
  moduleTitle: string;
  lessonTitle: string;
  visitedAt: string;
}

export interface ProgressState {
  version: 1;
  completed: Record<string, string>;
  lastVisited: LastVisited | null;
}

const STORAGE_KEY = "nurai:progress:v1";

const SERVER_SNAPSHOT: ProgressState = Object.freeze({
  version: 1,
  completed: Object.freeze({}),
  lastVisited: null,
});

const listeners = new Set<() => void>();
let cachedRaw: string | null | undefined = undefined;
let cachedState: ProgressState = SERVER_SNAPSHOT;
let migrated = false;
let storageBound = false;

function notify() {
  listeners.forEach((listener) => listener());
}

function migrateLegacyKeys(): ProgressState | null {
  if (typeof window === "undefined") return null;
  try {
    const completed: Record<string, string> = {};
    const now = new Date().toISOString();
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (key && key.startsWith("lesson:") && window.localStorage.getItem(key) === "done") {
        const lessonKey = key.slice("lesson:".length);
        if (lessonKey) {
          completed[lessonKey] = now;
        }
      }
    }
    if (Object.keys(completed).length === 0) return null;
    const next: ProgressState = { version: 1, completed, lastVisited: null };
    const raw = JSON.stringify(next);
    window.localStorage.setItem(STORAGE_KEY, raw);
    cachedRaw = raw;
    cachedState = next;
    return next;
  } catch {
    return null;
  }
}

function parseProgress(raw: string | null): ProgressState {
  if (!raw) return SERVER_SNAPSHOT;
  try {
    const parsed = JSON.parse(raw) as Partial<ProgressState> | null;
    if (!parsed || typeof parsed !== "object") return SERVER_SNAPSHOT;
    const completed: Record<string, string> = {};
    if (parsed.completed && typeof parsed.completed === "object") {
      for (const [k, v] of Object.entries(parsed.completed)) {
        if (typeof v === "string") completed[k] = v;
      }
    }
    const lv = parsed.lastVisited;
    const lastVisited: LastVisited | null =
      lv &&
      typeof lv === "object" &&
      typeof lv.moduleSlug === "string" &&
      typeof lv.lessonSlug === "string" &&
      typeof lv.moduleTitle === "string" &&
      typeof lv.lessonTitle === "string" &&
      typeof lv.visitedAt === "string"
        ? lv
        : null;
    return {
      version: 1,
      completed,
      lastVisited,
    };
  } catch {
    return SERVER_SNAPSHOT;
  }
}

function getSnapshot(): ProgressState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!migrated) {
      migrated = true;
      if (raw === null) {
        const migratedState = migrateLegacyKeys();
        if (migratedState) return migratedState;
      }
    }
    if (raw === cachedRaw) {
      return cachedState;
    }
    cachedRaw = raw;
    cachedState = parseProgress(raw);
    return cachedState;
  } catch {
    return cachedState;
  }
}

function getServerSnapshot(): ProgressState {
  return SERVER_SNAPSHOT;
}

function writeState(next: ProgressState) {
  const raw = JSON.stringify(next);
  cachedRaw = raw;
  cachedState = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, raw);
    } catch {
      // Ignore storage quota or private-mode errors gracefully
    }
  }
  notify();
}

function handleStorageEvent(event: StorageEvent) {
  if (event.key === STORAGE_KEY || event.key === null) {
    cachedRaw = undefined;
    notify();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  if (typeof window !== "undefined" && !storageBound) {
    window.addEventListener("storage", handleStorageEvent);
    storageBound = true;
  }
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined" && storageBound) {
      window.removeEventListener("storage", handleStorageEvent);
      storageBound = false;
    }
  };
}

export function toggleLesson(lessonKey: string): boolean {
  const current = getSnapshot();
  const nextCompleted = { ...current.completed };
  let isNowDone = false;
  if (nextCompleted[lessonKey]) {
    delete nextCompleted[lessonKey];
    isNowDone = false;
  } else {
    nextCompleted[lessonKey] = new Date().toISOString();
    isNowDone = true;
  }
  writeState({
    version: 1,
    completed: nextCompleted,
    lastVisited: current.lastVisited,
  });
  return isNowDone;
}

export function markVisited(meta: Omit<LastVisited, "visitedAt">): void {
  const current = getSnapshot();
  if (
    current.lastVisited &&
    current.lastVisited.moduleSlug === meta.moduleSlug &&
    current.lastVisited.lessonSlug === meta.lessonSlug &&
    current.lastVisited.lessonTitle === meta.lessonTitle
  ) {
    return;
  }
  writeState({
    version: 1,
    completed: current.completed,
    lastVisited: {
      ...meta,
      visitedAt: new Date().toISOString(),
    },
  });
}

export function resetProgress(): void {
  cachedRaw = null;
  cachedState = SERVER_SNAPSHOT;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      const legacyKeys: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (key && key.startsWith("lesson:")) legacyKeys.push(key);
      }
      legacyKeys.forEach((key) => window.localStorage.removeItem(key));
    } catch {
      // Ignore storage errors
    }
  }
  notify();
}

export function useReadingProgress() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const isDone = useCallback(
    (lessonKey: string) => Boolean(state.completed[lessonKey]),
    [state.completed]
  );

  const getModuleProgress = useCallback(
    (moduleSlug: string, lessonSlugs: string[]) => {
      let done = 0;
      for (const slug of lessonSlugs) {
        if (state.completed[`${moduleSlug}/${slug}`]) done += 1;
      }
      return { done, total: lessonSlugs.length };
    },
    [state.completed]
  );

  return {
    state,
    completed: state.completed,
    lastVisited: state.lastVisited,
    totalDone: Object.keys(state.completed).length,
    isDone,
    getModuleProgress,
    toggleLesson,
    markVisited,
    resetProgress,
  };
}
