import SectionHeading from "@/components/common/SectionHeading";
import { references } from "@/content/data";

export default function SectionReferences() {
  return (
    <section id="nguon-trich-dan" className="reveal">
      <SectionHeading id="nguon-trich-dan">Nguồn Trích Dẫn</SectionHeading>
      <ol className="list-decimal list-outside pl-6 space-y-3 text-sm text-text-muted leading-relaxed">
        {references.map((ref, i) => (
          <li key={i} className="break-words">
            {ref}
          </li>
        ))}
      </ol>
    </section>
  );
}
