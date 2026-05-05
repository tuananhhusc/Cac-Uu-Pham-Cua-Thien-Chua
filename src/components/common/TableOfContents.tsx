"use client";
import { navSections } from "@/lib/constants";
import { useActiveSection } from "@/hooks/useActiveSection";

export default function TableOfContents() {
  const sectionIds = navSections.map((s) => s.id);
  const activeId = useActiveSection(sectionIds);

  return (
    <nav aria-label="Mục lục">
      <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-text-muted mb-5">
        Mục Lục
      </h3>
      <ul className="space-y-1">
        {navSections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`toc-link block py-1.5 text-[0.82rem] leading-snug transition-all ${
                activeId === section.id
                  ? "toc-link-active"
                  : "text-text-muted hover:text-purple"
              }`}
            >
              {section.shortLabel}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
