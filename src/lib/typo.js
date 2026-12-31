// Espaces insécables du français : évite un « ? » ou un « : » seul en début de ligne.
// À l'affichage seulement ; ne touche ni aux données ni au JSON-LD.
export const nb = (t) =>
  typeof t === "string" ? t.replace(/ ([?!:;»€%])/g, "\u00a0$1").replace(/« /g, "«\u00a0").replace(/Paris 15/g, "Paris\u00a015") : t;

// Titres : en plus, « peut-elle », « rendez-vous » et « 5-star » ne sont jamais coupés au trait d'union.
export const nbTitre = (t) => {
  if (typeof t !== "string") return t;
  const morceaux = nb(t).split(/(peut-elle|rendez-vous|5-star)/);
  if (morceaux.length === 1) return morceaux[0];
  return morceaux.map((m, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{m}</span> : m));
};
