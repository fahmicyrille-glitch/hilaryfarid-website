"use client";

// src/components/GiftRequestForm.jsx
// Formulaire « Demander ma carte cadeau » (pages /carte-cadeau et /en/carte-cadeau).
// Sur le modèle de ContactForm.jsx : même endpoint FormSubmit, même honeypot,
// mêmes états chargement / succès / erreur et même repli téléphone + e-mail.
// Aucun paiement en ligne : jamais de RIB, d'IBAN ni de numéro de carte.
//
// Présélection de la formule : les boutons des cartes de formule pointent vers
// #demande-seance ou #demande-cure ; ce composant lit le hash (au chargement et au clic).
//
// Suivi : au succès uniquement, dataLayer « carte_cadeau_form_submit » avec
// formule / cabinet / remise. Aucune donnée personnelle.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { PHONE, PHONE_LINK, EMAIL } from "@/config/contact";

const ENDPOINT = "https://formsubmit.co/ajax/hilaryfarid.osteopathe@gmail.com";
const DEDICACE_MAX = 300;

// Valeurs envoyées à Hilary : toujours en français, quelle que soit la langue de la page.
const FORMULES = {
  seance: { value: "Une séance de drainage", fr: "Une séance de drainage", en: "A drainage session" },
  cure: { value: "Une cure de 5 séances", fr: "Une cure de 5 séances", en: "A course of 5 sessions" },
};
const CABINETS = {
  paris15: { value: "Paris 15", fr: "Paris 15", en: "Paris 15" },
  sevres: { value: "Sèvres", fr: "Sèvres", en: "Sèvres" },
};
const REMISES = {
  envoi_beneficiaire: {
    value: "Hilary envoie la carte directement à la personne",
    fr: "Hilary envoie la carte directement à la personne",
    en: "Hilary sends the card directly to the person",
  },
  remise_main: {
    value: "Je remets la carte moi-même : envoyez-la-moi par e-mail",
    fr: "Je remets la carte moi-même : envoyez-la-moi par e-mail",
    en: "I'll give the card myself: send it to me by email",
  },
};

const T = {
  fr: {
    formule: "Formule",
    cabinet: "Cabinet où la carte sera utilisée",
    giver: "Vous qui offrez",
    recipient: "La personne qui reçoit",
    firstName: "Prénom",
    lastName: "Nom",
    phone: "Téléphone",
    email: "E-mail",
    remise: "Remise de la carte",
    recipientEmail: "E-mail de la personne",
    dedicace: "Message de dédicace (optionnel)",
    dedicaceHelp: `${DEDICACE_MAX} caractères maximum`,
    date: "Date d'envoi souhaitée (optionnel)",
    dateHelp: "Par exemple avant le 24 décembre",
    submit: "Demander ma carte cadeau",
    sending: "Envoi en cours…",
    reassurance: "Réponse de Hilary sous 24 h.",
    privacy:
      "Ces informations servent uniquement à préparer et envoyer la carte cadeau. En indiquant les coordonnées de la personne qui reçoit la carte, vous confirmez que vous pouvez les communiquer. En savoir plus :",
    privacyLink: "politique de confidentialité",
    privacyHref: "/politique-confidentialite",
    subject: "Demande de carte cadeau",
    success:
      "Merci, votre demande est bien envoyée. Hilary vous recontacte sous 24 h pour le règlement : par virement, ou en espèces en passant au cabinet. Dès réception du paiement, elle prépare la carte et l'envoie par e-mail.",
    errorStart: "Le formulaire n'a pas pu être envoyé pour le moment. Contactez Hilary directement par téléphone au",
    errorMid: "ou par e-mail à",
    required: "obligatoire",
  },
  en: {
    formule: "Option",
    cabinet: "Clinic where the card will be used",
    giver: "You, the giver",
    recipient: "The person receiving the gift",
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone",
    email: "Email",
    remise: "Card delivery",
    recipientEmail: "The person's email",
    dedicace: "Personal message (optional)",
    dedicaceHelp: `${DEDICACE_MAX} characters maximum`,
    date: "Preferred sending date (optional)",
    dateHelp: "For example before 24 December",
    submit: "Request my gift card",
    sending: "Sending…",
    reassurance: "Hilary replies within 24 hours.",
    privacy:
      "This information is only used to prepare and send the gift card. By giving the details of the person receiving the card, you confirm you are entitled to share them. Learn more:",
    privacyLink: "privacy policy",
    privacyHref: "/en/politique-confidentialite",
    subject: "Gift card request",
    success:
      "Thank you, your request has been sent. Hilary will get back to you within 24 hours about payment: by bank transfer, or in cash when you drop by the practice. Once payment is received, she prepares the card and sends it by email.",
    errorStart: "The form couldn't be sent right now. Please contact Hilary directly by phone at",
    errorMid: "or by email at",
    required: "required",
  },
};

const INPUT =
  "mt-1 w-full p-3 text-base border border-graywarm/40 rounded-lg bg-white text-ink focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary";
const LABEL = "block text-sm font-semibold text-primary";
const LEGEND = "text-sm font-semibold text-primary";
const RADIO_CARD =
  "flex items-center gap-3 p-3 rounded-lg border border-graywarm/40 bg-white cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary/5 focus-within:ring-2 focus-within:ring-primary/40";

const HASH_TO_FORMULE = { "#demande-seance": "seance", "#demande-cure": "cure" };

function Req({ t }) {
  return (
    <span className="text-secondary" aria-hidden="true" title={t.required}>
      {" "}*
    </span>
  );
}

export default function GiftRequestForm({ isEn = false }) {
  const t = isEn ? T.en : T.fr;
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [botField, setBotField] = useState(""); // honeypot anti-spam
  const [formule, setFormule] = useState("");
  const [remise, setRemise] = useState("");
  const [dedicace, setDedicace] = useState("");
  const statusRef = useRef(null);

  // Présélection de la formule depuis le hash (#demande-seance / #demande-cure).
  useEffect(() => {
    const fromHash = (hash) => {
      const f = HASH_TO_FORMULE[hash];
      if (f) setFormule(f);
    };
    fromHash(window.location.hash);
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      fromHash(href.slice(href.indexOf("#")));
    };
    const onHash = () => fromHash(window.location.hash);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    if ((success || error) && statusRef.current) statusRef.current.focus();
  }, [success, error]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (botField !== "") return; // bot → ignore

    setLoading(true);
    setError(false);
    setSuccess(false);

    const form = e.target;
    const data = new FormData(form);
    const cabinetKey = data.get("_cabinet_key");
    const remiseKey = data.get("_remise_key");
    const formuleKey = formule;

    // Champs lisibles pour l'e-mail reçu par Hilary (valeurs en français).
    data.delete("_formule_key");
    data.delete("_cabinet_key");
    data.delete("_remise_key");
    data.set("Formule", FORMULES[formuleKey]?.value ?? "");
    data.set("Cabinet", CABINETS[cabinetKey]?.value ?? "");
    data.set("Remise de la carte", REMISES[remiseKey]?.value ?? "");
    data.set("Langue du formulaire", isEn ? "Anglais" : "Français");
    data.set("_replyto", data.get("Offrant – e-mail") ?? "");
    data.set(
      "_subject",
      `${t.subject} – ${FORMULES[formuleKey]?.[isEn ? "en" : "fr"] ?? ""} – ${CABINETS[cabinetKey]?.value ?? ""}`
    );

    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data });
      if (res.ok) {
        setSuccess(true);
        form.reset();
        setFormule("");
        setRemise("");
        setDedicace("");
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({
          event: "carte_cadeau_form_submit",
          formule: formuleKey,
          cabinet: cabinetKey,
          remise: remiseKey,
        });
      } else {
        setError(true);
      }
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {success && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="status"
          className="mb-6 p-4 rounded-lg bg-green-50 border border-green-200 text-green-800 text-base leading-relaxed"
        >
          {t.success}
        </div>
      )}

      {error && (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="mb-6 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-base leading-relaxed"
        >
          {t.errorStart}{" "}
          <a href={`tel:${PHONE_LINK}`} className="font-semibold underline">{PHONE}</a> {t.errorMid}{" "}
          <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a>.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Honeypot invisible anti-spam (même mécanisme que ContactForm) */}
        <input
          type="text"
          name="_honey"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          value={botField}
          onChange={(e) => setBotField(e.target.value)}
        />
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_template" value="table" />

        {/* Formule */}
        <fieldset>
          <legend className={LEGEND}>{t.formule}<Req t={t} /></legend>
          <div className="mt-2 grid sm:grid-cols-2 gap-3">
            {Object.entries(FORMULES).map(([key, f]) => (
              <label key={key} className={RADIO_CARD}>
                <input
                  type="radio"
                  name="_formule_key"
                  value={key}
                  required
                  checked={formule === key}
                  onChange={() => setFormule(key)}
                  className="w-5 h-5 accent-primary shrink-0"
                />
                <span className="text-base text-ink">{isEn ? f.en : f.fr}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Cabinet */}
        <fieldset>
          <legend className={LEGEND}>{t.cabinet}<Req t={t} /></legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            {Object.entries(CABINETS).map(([key, c]) => (
              <label key={key} className={RADIO_CARD}>
                <input type="radio" name="_cabinet_key" value={key} required className="w-5 h-5 accent-primary shrink-0" />
                <span className="text-base text-ink">{isEn ? c.en : c.fr}</span>
              </label>
            ))}
          </div>
        </fieldset>

        {/* Vous qui offrez */}
        <fieldset>
          <legend className={LEGEND}>{t.giver}</legend>
          <div className="mt-2 grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="gr-giver-first" className={LABEL}>{t.firstName}<Req t={t} /></label>
              <input id="gr-giver-first" name="Offrant – prénom" type="text" required autoComplete="given-name" className={INPUT} />
            </div>
            <div>
              <label htmlFor="gr-giver-last" className={LABEL}>{t.lastName}<Req t={t} /></label>
              <input id="gr-giver-last" name="Offrant – nom" type="text" required autoComplete="family-name" className={INPUT} />
            </div>
            <div>
              <label htmlFor="gr-giver-phone" className={LABEL}>{t.phone}<Req t={t} /></label>
              <input id="gr-giver-phone" name="Offrant – téléphone" type="tel" required autoComplete="tel" className={INPUT} />
            </div>
            <div>
              <label htmlFor="gr-giver-email" className={LABEL}>{t.email}<Req t={t} /></label>
              <input id="gr-giver-email" name="Offrant – e-mail" type="email" required autoComplete="email" className={INPUT} />
            </div>
          </div>
        </fieldset>

        {/* La personne qui reçoit (jamais de date de naissance) */}
        <fieldset>
          <legend className={LEGEND}>{t.recipient}</legend>
          <div className="mt-2 grid md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="gr-rec-first" className={LABEL}>{t.firstName}<Req t={t} /></label>
              <input id="gr-rec-first" name="Bénéficiaire – prénom" type="text" required autoComplete="off" className={INPUT} />
            </div>
            <div>
              <label htmlFor="gr-rec-last" className={LABEL}>{t.lastName}<Req t={t} /></label>
              <input id="gr-rec-last" name="Bénéficiaire – nom" type="text" required autoComplete="off" className={INPUT} />
            </div>
          </div>
        </fieldset>

        {/* Remise de la carte */}
        <fieldset>
          <legend className={LEGEND}>{t.remise}<Req t={t} /></legend>
          <div className="mt-2 space-y-3">
            {Object.entries(REMISES).map(([key, r]) => (
              <label key={key} className={RADIO_CARD}>
                <input
                  type="radio"
                  name="_remise_key"
                  value={key}
                  required
                  checked={remise === key}
                  onChange={() => setRemise(key)}
                  className="w-5 h-5 accent-primary shrink-0"
                />
                <span className="text-base text-ink">{isEn ? r.en : r.fr}</span>
              </label>
            ))}
          </div>
          {remise === "envoi_beneficiaire" && (
            <div className="mt-4">
              <label htmlFor="gr-rec-email" className={LABEL}>{t.recipientEmail}<Req t={t} /></label>
              <input id="gr-rec-email" name="Bénéficiaire – e-mail" type="email" required autoComplete="off" className={INPUT} />
            </div>
          )}
        </fieldset>

        {/* Dédicace (optionnel) */}
        <div>
          <label htmlFor="gr-dedicace" className={LABEL}>{t.dedicace}</label>
          <textarea
            id="gr-dedicace"
            name="Message de dédicace"
            rows={3}
            maxLength={DEDICACE_MAX}
            value={dedicace}
            onChange={(e) => setDedicace(e.target.value)}
            aria-describedby="gr-dedicace-help"
            className={INPUT}
          />
          <p id="gr-dedicace-help" className="mt-1 text-xs text-graywarm">
            {t.dedicaceHelp} ({dedicace.length}/{DEDICACE_MAX})
          </p>
        </div>

        {/* Date d'envoi souhaitée (optionnel) */}
        <div>
          <label htmlFor="gr-date" className={LABEL}>{t.date}</label>
          <input id="gr-date" name="Date d'envoi souhaitée" type="date" aria-describedby="gr-date-help" className={INPUT} />
          <p id="gr-date-help" className="mt-1 text-xs text-graywarm">{t.dateHelp}</p>
        </div>

        <div>
          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-primary text-offwhite py-3.5 rounded-full text-base font-bold shadow-md transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-secondary"
            }`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-offwhite border-t-transparent rounded-full animate-spin" />
                {t.sending}
              </span>
            ) : (
              t.submit
            )}
          </button>
          <p className="mt-3 text-center text-sm font-semibold text-primary">{t.reassurance}</p>
          <p className="mt-2 text-center text-xs text-graywarm leading-relaxed">
            {t.privacy}{" "}
            <Link href={t.privacyHref} className="underline underline-offset-2 text-secondary hover:text-primary">
              {t.privacyLink}
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}
