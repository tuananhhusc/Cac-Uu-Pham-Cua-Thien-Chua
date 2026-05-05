"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/constants";

interface HeaderProps {
  showTools?: boolean;
}

export default function Header({ showTools = false }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [fontSize, setFontSize] = useState<number>(100);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (showTools) {
      const article = document.querySelector('.article-body') as HTMLElement;
      if (article) article.style.fontSize = `${fontSize}%`;
    }
  }, [fontSize, showTools]);

  const handlePrint = () => window.print();

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: siteConfig.title, text: siteConfig.subtitle, url: window.location.href });
      } catch (err) {}
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Đã sao chép liên kết!");
    }
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 print-hide ${scrolled ? "glass shadow-md border-b border-border-light py-2" : "bg-transparent py-4"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <span className="text-2xl text-gold drop-shadow-sm">✝</span>
          <div>
            <span className={`font-heading font-bold text-xs sm:text-sm tracking-wide transition-colors ${scrolled ? "text-jesuit-red" : "text-parchment"}`}>
              CÁC ƯU PHẨM
            </span>
            <span className={`hidden lg:inline font-heading text-[10px] sm:text-xs ml-2 transition-colors ${scrolled ? "text-text-muted" : "text-parchment-deep"}`}>
              Của Thiên Chúa
            </span>
          </div>
        </Link>

        {/* Right side nav & tools */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="/article" className={`hidden md:inline font-heading text-sm font-medium transition-colors hover:text-gold ${scrolled ? "text-text-body" : "text-parchment"}`}>
            Đọc Khảo Luận
          </Link>

          {showTools && (
            <div className={`flex items-center gap-2 sm:gap-4 pl-4 sm:pl-6 border-l ${scrolled ? 'border-border-light' : 'border-parchment/30'}`}>
              {/* Font Controls */}
              <div className={`flex items-center gap-1 sm:gap-2 rounded-full px-1 sm:px-2 py-0.5 sm:py-1 transition-colors ${scrolled ? 'bg-parchment-deep border border-border-light shadow-inner' : 'bg-dark/30 backdrop-blur border border-parchment/20'}`}>
                <button onClick={() => setFontSize(p => Math.max(90, p - 10))} className={`w-5 h-5 sm:w-6 sm:h-6 flex justify-center items-center rounded-full font-serif text-[10px] sm:text-xs transition-all ${scrolled ? 'hover:bg-gold hover:text-dark text-jesuit-red' : 'hover:bg-gold/50 text-parchment'}`} title="Thu nhỏ chữ">A-</button>
                <span className={`text-[10px] sm:text-xs font-bold w-6 sm:w-8 text-center transition-colors ${scrolled ? 'text-jesuit-red' : 'text-parchment'}`}>{fontSize}%</span>
                <button onClick={() => setFontSize(p => Math.min(130, p + 10))} className={`w-5 h-5 sm:w-6 sm:h-6 flex justify-center items-center rounded-full font-serif text-xs sm:text-lg transition-all ${scrolled ? 'hover:bg-gold hover:text-dark text-jesuit-red' : 'hover:bg-gold/50 text-parchment'}`} title="Phóng to chữ">A+</button>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-1.5 sm:gap-2">
                <button onClick={handleShare} className={`w-7 h-7 sm:w-8 sm:h-8 flex justify-center items-center rounded-full transition-all ${scrolled ? 'bg-parchment-deep text-jesuit-red hover:bg-gold hover:text-dark border border-border-light hover:border-gold shadow-sm' : 'bg-dark/30 text-parchment hover:bg-gold/50 border border-parchment/20'}`} title="Chia sẻ">
                  <svg width="12" height="12" className="sm:w-[14px] sm:h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line></svg>
                </button>
                <button onClick={handlePrint} className={`w-7 h-7 sm:w-8 sm:h-8 flex justify-center items-center rounded-full transition-all ${scrolled ? 'bg-parchment-deep text-jesuit-red hover:bg-gold hover:text-dark border border-border-light hover:border-gold shadow-sm' : 'bg-dark/30 text-parchment hover:bg-gold/50 border border-parchment/20'}`} title="In PDF">
                  <svg width="12" height="12" className="sm:w-[14px] sm:h-[14px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
