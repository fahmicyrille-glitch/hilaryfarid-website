// src/components/Faq.jsx
// Accordéon en <details> natifs : sans JavaScript, réponses présentes dans le HTML même repliées.
// items : [{ q, a, id? }] — a : texte ou nœud React ; id : ancre de la question.
import { nb } from "@/lib/typo";

export default function Faq({ items = [] }) {
  return (
    <div className="border-t border-sable-filet">
      {items.map(({ q, a, id }) => (
        <details key={q} id={id} className="border-b border-sable-filet">
          <summary className="flex min-h-[60px] items-center justify-between gap-4 py-2 text-[17px] font-semibold leading-[1.35] text-brun hover:text-lien lg:min-h-[72px] lg:text-[19px]">
            <span>{nb(q)}</span>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#9A6A3F" strokeWidth="2" strokeLinecap="round" className="faq-plus shrink-0 transition-transform duration-200" aria-hidden="true">
              <path d="M8 2v12M2 8h12" />
            </svg>
          </summary>
          <div className="max-w-[65ch] pb-[18px] text-[16px] leading-[1.55] lg:pb-6 lg:text-[17px]">{nb(a)}</div>
        </details>
      ))}
    </div>
  );
}
