import Link from "next/link";
import { siteConfig } from "@/lib/constants";
import Header from "@/components/layout/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #D4AF37 1px, transparent 1px), radial-gradient(circle at 75% 75%, #D4AF37 1px, transparent 1px)`,
              backgroundSize: "60px 60px",
            }}
          />
          {/* Gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-b from-purple-deep/30 via-transparent to-dark/80" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />

          {/* Content */}
          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
            {/* Cross icon */}
            <div className="mb-8 animate-fade-in">
              <span className="text-5xl text-gold animate-shimmer inline-block">✝</span>
            </div>

            {/* Subtitle */}
            <p className="font-heading text-xs sm:text-sm uppercase tracking-[0.3em] text-gold-light mb-6 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Khảo Luận Thần Học Hệ Thống
            </p>

            {/* Main title */}
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-parchment leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: "0.4s" }}>
              Các Ưu Phẩm
              <br />
              <span className="text-gold">Của Thiên Chúa</span>
            </h1>

            {/* Ornamental line */}
            <div className="ornament-line animate-fade-up" style={{ animationDelay: "0.6s" }} />

            {/* Description */}
            <p className="font-serif text-base sm:text-lg text-parchment-deep/80 max-w-2xl mx-auto mt-6 leading-relaxed animate-fade-up" style={{ animationDelay: "0.8s" }}>
              {siteConfig.description}
            </p>

            {/* CTA Button */}
            <div className="mt-10 animate-fade-up" style={{ animationDelay: "1s" }}>
              <Link
                href="/article"
                className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-purple to-purple-deep text-parchment font-heading font-semibold text-sm uppercase tracking-widest rounded-lg hover:shadow-lg hover:shadow-purple/30 transition-all duration-300 hover:scale-105 border border-gold/20"
              >
                Bắt Đầu Đọc
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            {/* Motto */}
            <p className="mt-16 text-xs text-text-muted italic font-serif animate-fade-up" style={{ animationDelay: "1.2s" }}>
              &ldquo;{siteConfig.motto}&rdquo; — {siteConfig.mottoVi}
            </p>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-24 px-6 bg-parchment parchment-texture">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-gold text-3xl">❧</span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-text-heading mt-4 mb-6">
              Tổng Quan Nội Dung
            </h2>
            <p className="font-serif text-text-body leading-relaxed mb-12">
              Khảo luận này trình bày một phân tích toàn diện, kiên định với các tiêu chuẩn của thần học hệ thống, nhằm giải phẫu các chiều kích lịch sử, triết học và Thánh Kinh của các ưu phẩm Thiên Chúa.
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {[
                { icon: "📜", title: "Chiều Kích Lịch Sử", desc: "Tiến trình phát triển thuật ngữ và nhận thức luận" },
                { icon: "🏛️", title: "Nền Tảng Tôma", desc: "Hệ thống hữu thể luận của Thánh Tôma Aquinô" },
                { icon: "📖", title: "Khảo Sát Kinh Thánh", desc: "Đối chiếu các thuộc tính với Thánh Kinh" },
                { icon: "⚖️", title: "Hội Tụ & Phân Cực", desc: "So sánh Công giáo và Tin Lành" },
                { icon: "🔥", title: "Biện Minh Thần Học", desc: "Bài toán về sự ác và Theodicy" },
                { icon: "🙏", title: "Ứng Dụng Thực Tiễn", desc: "Đời sống đức tin và cầu nguyện" },
              ].map((item) => (
                <div key={item.title} className="p-5 rounded-xl bg-parchment-deep/50 border border-border-light hover:border-gold/40 hover:shadow-md transition-all duration-300 group">
                  <span className="text-2xl block mb-3">{item.icon}</span>
                  <h3 className="font-heading font-semibold text-sm text-text-heading mb-1 group-hover:text-purple transition-colors">{item.title}</h3>
                  <p className="text-xs text-text-muted font-serif">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-12">
              <Link
                href="/article"
                className="inline-flex items-center gap-2 text-purple font-heading font-semibold text-sm hover:text-purple-deep transition-colors"
              >
                Đọc toàn bộ khảo luận
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-center py-8 px-6">
        <p className="text-xs text-text-muted font-heading">
          © {new Date().getFullYear()} · {siteConfig.title}
        </p>
      </footer>
    </>
  );
}
