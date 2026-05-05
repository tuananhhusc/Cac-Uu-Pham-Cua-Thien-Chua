import { siteConfig } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-dark text-parchment-deep">
      <div className="max-w-4xl mx-auto px-6 py-16 text-center">
        <div className="text-3xl text-gold mb-4">✝</div>
        <p className="font-heading text-lg font-semibold text-gold tracking-widest mb-2">
          {siteConfig.motto}
        </p>
        <p className="font-serif text-sm text-text-muted italic mb-8">
          {siteConfig.mottoVi}
        </p>
        <div className="ornament-line mb-8" />
        <p className="text-xs text-text-muted leading-relaxed max-w-xl mx-auto">
          {siteConfig.subtitle}
        </p>
        <p className="text-xs text-text-muted mt-6">
          © {new Date().getFullYear()} · {siteConfig.title}
        </p>
      </div>
    </footer>
  );
}
