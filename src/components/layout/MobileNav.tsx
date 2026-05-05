"use client";
import { useState } from "react";
import TableOfContents from "@/components/common/TableOfContents";

export default function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 left-8 z-40 w-12 h-12 rounded-full bg-purple text-parchment flex items-center justify-center shadow-lg hover:bg-purple-deep transition-all cursor-pointer"
        aria-label="Mở mục lục"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M3 5h14M3 10h14M3 15h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 bg-dark/50 z-50" onClick={() => setOpen(false)} />
          <div className="fixed left-0 top-0 bottom-0 w-80 max-w-[85vw] bg-parchment z-50 shadow-2xl overflow-y-auto p-6 animate-slide-down">
            <div className="flex justify-between items-center mb-6">
              <span className="font-heading text-sm font-bold text-purple uppercase tracking-widest">Mục Lục</span>
              <button onClick={() => setOpen(false)} className="text-text-muted hover:text-purple transition-colors cursor-pointer" aria-label="Đóng">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>
            <div onClick={() => setOpen(false)}>
              <TableOfContents />
            </div>
          </div>
        </>
      )}
    </div>
  );
}
