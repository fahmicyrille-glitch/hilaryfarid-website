// Espaces insécables du français : évite un « ? » ou un « : » seul en début de ligne.
// À l'affichage seulement ; ne touche ni aux données ni au JSON-LD.
export const nb = (t) =>
  typeof t === "string" ? t.replace(/ ([?!:;»€])/g, "\u00a0$1").replace(/« /g, "«\u00a0") : t;

// Titres d'articles : en plus, « peut-elle » n'est jamais coupé au trait d'union.
export const nbTitre = (t) =>
  nb(t).split(/(peut-elle)/).map((m, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{m}</span> : m));
