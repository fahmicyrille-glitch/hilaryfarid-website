"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { PHONE, PHONE_LINK, EMAIL } from "@/config/contact";
import { buildContactPayload, sendForm } from "@/lib/web3forms";

export default function ContactForm() {
  const pathname = usePathname();
  const isEn = pathname?.startsWith("/en") ?? false;
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);

  // honeypot anti-spam
  const [botField, setBotField] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (botField !== "") return; // bot → ignore

    setLoading(true);
    setError(false);

    const form = e.target;
    const data = new FormData(form);
    const subject = isEn
      ? "New message from Hilary Farid's website (EN)"
      : "Nouveau message depuis le site Hilary Farid";

    // Envoi JSON vers Web3Forms (le champ piège n'est jamais envoyé)
    const payload = buildContactPayload(
      {
        name: data.get("name"),
        email: data.get("email"),
        telephone: data.get("telephone"),
        message: data.get("message"),
      },
      subject
    );

    const sent = await sendForm(payload);
    if (sent) {
      setSuccess(true);
      form.reset();
    } else {
      setError(true);
    }
    setLoading(false);
  };

  return (
    <div>
      {/* ✔ Message de succès */}
      {success && (
        <div className="mb-4 p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 animate-fade-in">
          🎉 {isEn ? "Your message has been sent! I'll get back to you shortly." : "Votre message a bien été envoyé ! Je vous réponds rapidement."}
        </div>
      )}

      {/* ⚠ Message d'erreur avec solution de repli */}
      {error && (
        <div className="mb-4 p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 animate-fade-in">
          {isEn ? (
            <>
              ⚠️ The form couldn't be sent right now. Please contact me directly by phone at{" "}
              <a href={`tel:${PHONE_LINK}`} className="font-semibold underline">{PHONE}</a> or by email at{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a>.
            </>
          ) : (
            <>
              ⚠️ Le formulaire n'a pas pu être envoyé pour le moment. Contactez-moi directement par téléphone au{" "}
              <a href={`tel:${PHONE_LINK}`} className="font-semibold underline">{PHONE}</a> ou par e-mail à{" "}
              <a href={`mailto:${EMAIL}`} className="font-semibold underline">{EMAIL}</a>.
            </>
          )}
        </div>
      )}

      {/* === FORMULAIRE === */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Honeypot invisible anti-spam */}
        <input
          type="text"
          name="_honey"
          className="hidden"
          value={botField}
          onChange={(e) => setBotField(e.target.value)}
        />

        {/* Nom */}
        <div>
        <label htmlFor="contact-name" className="text-sm font-medium text-graywarm block mb-1">
          {isEn ? "Name" : "Nom"}
        </label>
        <input
          id="contact-name"
          type="text"
          name="name"
          autoComplete="name"
          placeholder={isEn ? "Your name" : "Votre nom"}
          required
          className="w-full p-3 border rounded-lg"
        />
        </div>

        {/* Email */}
        <div>
        <label htmlFor="contact-email" className="text-sm font-medium text-graywarm block mb-1">
          {isEn ? "Email" : "E-mail"}
        </label>
        <input
          id="contact-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder={isEn ? "Your email" : "Votre e-mail"}
          required
          className="w-full p-3 border rounded-lg"
        />
        </div>

        {/* 📞 Champ téléphone (non obligatoire) */}
        <div>
        <label htmlFor="contact-telephone" className="text-sm font-medium text-graywarm block mb-1">
          {isEn ? "Phone (optional)" : "Téléphone (optionnel)"}
        </label>
        <input
          id="contact-telephone"
          type="tel"
          name="telephone"
          autoComplete="tel"
          placeholder={isEn ? "Your phone (optional)" : "Votre téléphone (optionnel)"}
          className="w-full p-3 border rounded-lg"
        />
        </div>

        {/* Message */}
        <div>
        <label htmlFor="contact-message" className="text-sm font-medium text-graywarm block mb-1">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder={isEn ? "Your message" : "Votre message"}
          rows={5}
          required
          className="w-full p-3 border rounded-lg"
        />
        </div>

        {/* Bouton */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-primary text-offwhite py-3 rounded-lg font-semibold transition
            ${loading ? "opacity-70 cursor-not-allowed" : "hover:bg-secondary"}
          `}
        >
          {loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-offwhite border-t-transparent rounded-full animate-spin"></span>
              {isEn ? "Sending…" : "Envoi en cours…"}
            </span>
          ) : (
            isEn ? "Send Message" : "Envoyer le message"
          )}
        </button>
      </form>

      {/* Animation CSS */}
      <style jsx>{`
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out forwards;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(5px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
