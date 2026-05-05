import React from "react";

interface BlockQuoteProps {
  children: React.ReactNode;
  author?: string;
  source?: string;
}

export default function BlockQuote({ children, author, source }: BlockQuoteProps) {
  return (
    <blockquote className="my-8 pl-6 border-l-4 border-gold bg-gold-faint rounded-r-lg py-5 pr-5">
      <div className="italic text-text-body leading-relaxed font-serif">{children}</div>
      {(author || source) && (
        <footer className="mt-3 text-sm text-text-muted font-heading not-italic">
          {author && <span className="font-semibold">{author}</span>}
          {source && <span> — {source}</span>}
        </footer>
      )}
    </blockquote>
  );
}
