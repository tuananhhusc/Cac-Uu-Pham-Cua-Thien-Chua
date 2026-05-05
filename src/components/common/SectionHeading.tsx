import React from "react";

interface SectionHeadingProps {
  id: string;
  children: React.ReactNode;
  level?: 2 | 3;
}

export default function SectionHeading({ id, children, level = 2 }: SectionHeadingProps) {
  const Tag = level === 2 ? "h2" : "h3";
  const baseClass =
    level === 2
      ? "font-heading text-[1.875rem] font-bold text-text-heading mt-14 mb-6 leading-tight"
      : "font-heading text-[1.375rem] font-semibold text-purple mt-10 mb-4 leading-snug";

  return (
    <Tag id={id} className={`${baseClass} scroll-mt-20 group`}>
      <span>{children}</span>
      <a
        href={`#${id}`}
        className="ml-2 opacity-0 group-hover:opacity-100 transition-opacity text-gold"
        aria-label={`Link to ${children}`}
      >
        #
      </a>
    </Tag>
  );
}
