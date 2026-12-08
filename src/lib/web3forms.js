// src/lib/web3forms.js
// Construction des données envoyées à Web3Forms et envoi (côté navigateur).
// Fonctions pures pour les payloads : testables sans navigateur.
import { FORM_ENDPOINT, FORM_ACCESS_KEY } from "../config/forms.js";

// Champs techniques du formulaire carte cadeau : jamais envoyés tels quels.
const GIFT_INTERNAL_KEYS = ["_honey", "_formule_key", "_cabinet_key", "_remise_key"];

/**
 * Formulaire de contact.
 * @param {{ name: string, email: string, telephone?: string, message: string }} fields
 * @param {string} subject
 */
export function buildContactPayload(fields, subject) {
  return {
    access_key: FORM_ACCESS_KEY,
    subject,
    name: fields.name ?? "",
    email: fields.email ?? "",
    telephone: fields.telephone ?? "",
    message: fields.message ?? "",
  };
}

/**
 * Formulaire carte cadeau.
 * @param {Array<[string, string]>} entries  champs lisibles (libellés français), ex. ["Offrant – prénom", "Camille"]
 * @param {string} subject
 */
export function buildGiftPayload(entries, subject) {
  const readable = {};
  for (const [k, v] of entries) {
    if (GIFT_INTERNAL_KEYS.includes(k)) continue;
    readable[k] = typeof v === "string" ? v : String(v ?? "");
  }
  const first = readable["Offrant – prénom"] ?? "";
  const last = readable["Offrant – nom"] ?? "";
  return {
    access_key: FORM_ACCESS_KEY,
    subject,
    name: `${first} ${last}`.trim(),
    email: readable["Offrant – e-mail"] ?? "",
    ...readable,
  };
}

/**
 * Envoi à Web3Forms. Succès uniquement si la réponse HTTP est OK ET json.success === true.
 * Toute autre issue (statut, success false, réponse illisible, échec réseau) → false.
 */
export async function sendForm(payload) {
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    return res.ok && json?.success === true;
  } catch {
    return false;
  }
}
