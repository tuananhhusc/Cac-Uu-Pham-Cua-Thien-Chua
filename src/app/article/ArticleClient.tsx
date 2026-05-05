"use client";
import { useEffect } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/Sidebar";
import MobileNav from "@/components/layout/MobileNav";
import ScrollProgress from "@/components/common/ScrollProgress";
import BackToTop from "@/components/common/BackToTop";
import Divider from "@/components/common/Divider";
import { siteConfig } from "@/lib/constants";
import { useReadingPosition } from "@/hooks/useReadingPosition";

import SectionDanNhap from "@/components/sections/SectionDanNhap";
import SectionLichSu from "@/components/sections/SectionLichSu";
import SectionToma from "@/components/sections/SectionToma";
import SectionCaiChanh from "@/components/sections/SectionCaiChanh";
import SectionIncommunicable from "@/components/sections/SectionIncommunicable";
import SectionCommunicable from "@/components/sections/SectionCommunicable";
import SectionOmni from "@/components/sections/SectionOmni";
import SectionKinhThanh from "@/components/sections/SectionKinhThanh";
import SectionHoiTu from "@/components/sections/SectionHoiTu";
import SectionTheodicy from "@/components/sections/SectionTheodicy";
import SectionUngDung from "@/components/sections/SectionUngDung";
import SectionReferences from "@/components/sections/SectionReferences";

export default function ArticleClient() {
  const { savedPosition, resumeReading, dismiss } = useReadingPosition("uupham");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.05, rootMargin: "0px 0px -50px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <Header showTools={true} />

      {/* Article Hero */}
      <div className="relative pt-32 pb-24 px-6 text-center bg-gradient-to-b from-jesuit-red-deep to-jesuit-red bg-sunburst overflow-hidden border-b border-border-gold shadow-md">
        <div className="absolute inset-0 bg-dark/30 mix-blend-multiply pointer-events-none"></div>
        <div className="relative z-10">
          <span className="text-4xl text-gold mb-4 inline-block drop-shadow-md">✝</span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-parchment leading-tight max-w-3xl mx-auto mb-4 drop-shadow-lg">
            {siteConfig.title}
          </h1>
          <p className="font-heading text-sm text-gold-light/90 max-w-2xl mx-auto tracking-wide font-medium uppercase tracking-[0.2em] opacity-90">
            {siteConfig.subtitle}
          </p>
          <div className="ornament-line mt-8 opacity-70" />
        </div>
      </div>

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto flex px-4 sm:px-6 lg:px-8 py-12 gap-12">
        <Sidebar />

        <article className="flex-1 min-w-0 max-w-prose mx-auto article-body parchment-texture">
          <SectionDanNhap />
          <Divider />
          <SectionLichSu />
          <Divider />
          <SectionToma />
          <Divider />
          <SectionCaiChanh />
          <Divider />
          <SectionIncommunicable />
          <Divider />
          <SectionCommunicable />
          <Divider />
          <SectionOmni />
          <Divider />
          <SectionKinhThanh />
          <Divider />
          <SectionHoiTu />
          <Divider />
          <SectionTheodicy />
          <Divider />
          <SectionUngDung />
          <Divider />
          <SectionReferences />
        </article>
      </div>

      <MobileNav />
      <BackToTop />
      
      {/* Resume Reading Notification */}
      {savedPosition && (
        <div className="fixed bottom-24 right-8 z-40 bg-dark text-parchment p-4 rounded-lg shadow-2xl flex items-center gap-4 animate-fade-up print-hide">
          <div>
            <p className="text-sm font-heading font-bold mb-1 text-gold">Tiếp tục đọc?</p>
            <p className="text-xs text-parchment-deep opacity-80">Bạn đang đọc dở khảo luận này.</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={resumeReading}
              className="px-3 py-1.5 bg-purple text-xs font-heading font-semibold rounded hover:bg-purple-deep transition-colors"
            >
              Tiếp tục
            </button>
            <button 
              onClick={dismiss}
              className="px-3 py-1.5 bg-transparent border border-border-light text-xs font-heading rounded hover:bg-parchment hover:text-dark transition-colors"
            >
              Bỏ qua
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
