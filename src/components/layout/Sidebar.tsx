import TableOfContents from "@/components/common/TableOfContents";

export default function Sidebar() {
  return (
    <aside className="hidden lg:block w-72 shrink-0">
      <div className="sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto pr-4 pb-8">
        <TableOfContents />
        <div className="ornament-line mt-8" />
        <p className="mt-4 text-[0.7rem] text-text-muted text-center italic font-serif">
          &ldquo;Fides quaerens intellectum&rdquo;
        </p>
      </div>
    </aside>
  );
}
