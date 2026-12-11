"use client";

import { createContext, ReactNode, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "nurai:motion";

export const MOTION_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem("${STORAGE_KEY}");if(s==="on"||s==="off"){document.documentElement.dataset.motion=s;return;}var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;document.documentElement.dataset.motion=r?"off":"on";}catch(e){document.documentElement.dataset.motion="off";}})();`;

interface MotionContextValue {
  motionEnabled: boolean;
  toggleMotion: () => void;
  hydrated: boolean;
}

const MotionContext = createContext<MotionContextValue>({
  motionEnabled: false,
  toggleMotion: () => {},
  hydrated: false,
});

export function MotionProvider({ children }: { children: ReactNode }) {
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let initial = false;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "on") {
        initial = true;
      } else if (saved === "off") {
        initial = false;
      } else {
        initial = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      }
    } catch {
      initial = false;
    }

    document.documentElement.dataset.motion = initial ? "on" : "off";
    setMotionEnabled(initial);
    setHydrated(true);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved === "on" || saved === "off") return;
      } catch {
        // Ignore storage access errors
      }
      const next = !event.matches;
      document.documentElement.dataset.motion = next ? "on" : "off";
      setMotionEnabled(next);
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  const toggleMotion = useCallback(() => {
    setMotionEnabled((prev) => {
      const next = !prev;
      const value = next ? "on" : "off";
      document.documentElement.dataset.motion = value;
      try {
        window.localStorage.setItem(STORAGE_KEY, value);
      } catch {
        // Ignore storage write errors
      }
      return next;
    });
  }, []);

  return (
    <MotionContext.Provider value={{ motionEnabled, toggleMotion, hydrated }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
