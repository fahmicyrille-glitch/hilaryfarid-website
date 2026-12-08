// src/config/giftForm.js
// Configuration du formulaire « Demander ma carte cadeau » (GiftRequestForm).
// Cabinets : la clé (paris15 / sevres) est la valeur technique envoyée au dataLayer,
// le nom et l'adresse sont affichés dans le formulaire et repris dans l'e-mail.
export const GIFT_CABINETS = {
  paris15: { name: "Cabinet Letellier", address: "28 rue Letellier, 75015 Paris" },
  sevres: { name: "Cabinet Sèvres 92", address: "104 Grande Rue, 92310 Sèvres" },
};

/** Valeur du champ « Cabinet » de l'e-mail : « Cabinet Letellier – 28 rue Letellier, 75015 Paris ». */
export function giftCabinetLabel(key) {
  const c = GIFT_CABINETS[key];
  return c ? `${c.name} – ${c.address}` : "";
}

/** Sujet de l'e-mail : « Demande de carte cadeau – <formule> – Cabinet Letellier » (sans l'adresse). */
export function giftSubject(prefix, formuleLabel, cabinetKey) {
  return `${prefix} – ${formuleLabel ?? ""} – ${GIFT_CABINETS[cabinetKey]?.name ?? ""}`;
}
