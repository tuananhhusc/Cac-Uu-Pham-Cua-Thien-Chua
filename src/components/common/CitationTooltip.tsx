"use client";
import React, { useState } from "react";
import { references } from "@/content/data";

interface CitationTooltipProps {
  id: number;
}

export default function CitationTooltip({ id }: CitationTooltipProps) {
  const [isVisible, setIsVisible] = useState(false);
  const citationText = references[id - 1] || "Không tìm thấy trích dẫn.";

  return (
    <span 
      className="relative inline-block ml-0.5 print-hide"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <sup className="cursor-help text-purple-light font-heading font-semibold hover:text-gold transition-colors text-[0.7em]">
        [{id}]
      </sup>
      
      {isVisible && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-dark text-parchment text-xs font-serif leading-relaxed rounded shadow-xl z-50 animate-fade-in pointer-events-none">
          <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-dark rotate-45"></div>
          {citationText}
        </div>
      )}
    </span>
  );
}
