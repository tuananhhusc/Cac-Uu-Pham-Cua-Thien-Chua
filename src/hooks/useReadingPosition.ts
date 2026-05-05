"use client";
import { useState, useEffect } from "react";

export function useReadingPosition(articleId: string) {
  const [savedPosition, setSavedPosition] = useState<number | null>(null);

  useEffect(() => {
    const key = `reading_position_${articleId}`;
    const saved = localStorage.getItem(key);
    if (saved) {
      const position = parseInt(saved, 10);
      if (position > 500) { // Only prompt if they scrolled a bit
        setSavedPosition(position);
      }
    }

    const handleScroll = () => {
      // Debounce saving to localStorage
      clearTimeout((window as any).scrollTimeout);
      (window as any).scrollTimeout = setTimeout(() => {
        localStorage.setItem(key, window.scrollY.toString());
      }, 500);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [articleId]);

  const resumeReading = () => {
    if (savedPosition) {
      window.scrollTo({ top: savedPosition, behavior: "smooth" });
      setSavedPosition(null);
    }
  };

  const dismiss = () => {
    setSavedPosition(null);
  };

  return { savedPosition, resumeReading, dismiss };
}
