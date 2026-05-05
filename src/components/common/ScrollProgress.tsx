"use client";
import { useScrollProgress } from "@/hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-[3px]">
      <div
        className="h-full bg-gradient-to-r from-gold-dark via-gold to-gold-light transition-all duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
