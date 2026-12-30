// Une seule source pour la FAQ affichée et le schéma FAQPage (toujours identiques).
// items : [{ q, a }] — a : texte simple.
export const faqPage = (items, extra = {}) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  ...extra,
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});
