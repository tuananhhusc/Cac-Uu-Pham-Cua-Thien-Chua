"use client";
import { useState, useEffect } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-purple text-parchment flex items-center justify-center shadow-lg hover:bg-purple-deep transition-all duration-300 hover:scale-110 gold-glow cursor-pointer"
      aria-label="Về đầu trang"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path d="M10 4L4 12h4v4h4v-4h4L10 4z" fill="currentColor" />
      </svg>
    </button>
  );
}
