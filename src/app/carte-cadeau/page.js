// src/app/carte-cadeau/page.js — Server Component
// « Offrir un drainage » : carte cadeau vendue toute l'année, livrée par e-mail
// après une demande (formulaire de la page ou téléphone). Pas de paiement en ligne.
// Le layout racine fournit déjà <main> : cette page utilise un <div>.
import Link from "next/link";
import { FadeInNoShift } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import GiftCardLink from "@/components/GiftCardLink";
import GiftPhoneLink from "@/components/GiftPhoneLink";
import GiftDrainageIntro from "@/components/GiftDrainageIntro";
import GiftRequestForm from "@/components/GiftRequestForm";
import { PHONE } from "@/config/contact";
import { PARIS15_RATING, SEVRES_RATING } from "@/config/siteConfig";
import {
  IconGift,
  IconPhone,
  IconMail,
  IconDroplets,
  IconSparkle,
  IconCheck,
  IconStar,
} from "@/components/icons/UiIcons";

const PAGE_URL = "https://www.hilaryfarid-osteopathe.fr/carte-cadeau";
// Boutons « Offrir un drainage » : vers le formulaire de la page (#demande).
// Les boutons des cartes de formule présélectionnent la formule (#demande-seance / #demande-cure).
const DEMANDE = "#demande";
const frNum = (v) => String(v).replace(".", ",");

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    name: "Offrir un drainage Renata França – Carte cadeau",
    description:
      "Offrez une séance ou une cure de 5 séances de drainage Renata França, à Sèvres ou à Paris 15, toute l'année.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.hilaryfarid-osteopathe.fr" },
        { "@type": "ListItem", position: 2, name: "Offrir un drainage", item: PAGE_URL },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Offrir un drainage Renata França",
    serviceType: "Carte cadeau drainage Renata França",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    description:
      "Carte cadeau pour une séance ou une cure de 5 séances de drainage Renata França, valable 12 mois dans les cabinets de Sèvres et Paris 15.",
  },
];

const OCCASIONS = [
  "Anniversaire ou fête",
  "Naissance & post-partum",
  "Remerciement ou attention",
  "Préparation d'un événement (mariage, shooting…)",
  "Récupération sportive",
  "Simplement faire du bien",
];

const STEPS = [
  { step: "1. Remplissez la demande", text: "Formule, cabinet, prénom de la personne." },
  { step: "2. Réglez", text: "Par virement, ou en espèces en passant au cabinet." },
  { step: "3. Hilary envoie la carte", text: "Par e-mail, à vous pour la remettre, ou directement à la personne." },
  { step: "4. La personne réserve", text: "Sur Doctolib ou par téléphone, à Sèvres ou à Paris 15, pendant 12 mois." },
];

const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 bg-primary text-offwhite font-bold px-7 py-3.5 rounded-full shadow-md hover:bg-secondary transition";
const BTN_SECONDARY =
  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-primary font-semibold hover:bg-primary/5 transition-colors";

export default function CarteCadeauPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA) }}
      />

      {/* ================= HERO ================= */}
      <section className="bg-primary text-offwhite relative overflow-hidden py-16 md:py-20 px-6">
        <div className="absolute inset-0 opacity-[0.12] pointer-events-none bg-[radial-gradient(circle_at_top,_#ffffff_0,_transparent_55%)]" />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <span className="mx-auto w-16 h-16 rounded-2xl bg-offwhite/10 border border-offwhite/30 flex items-center justify-center mb-6">
            <IconGift className="w-8 h-8 text-amber-300" />
          </span>
          <h1 className="text-4xl md:text-5xl font-semibold text-offwhite">
            Offrir un drainage Renata França
          </h1>
          <p className="mt-5 text-lg text-offwhite/90 max-w-2xl mx-auto">
            Le cadeau bien-être qui fait vraiment plaisir : une séance ou une cure de
            drainage Renata França, à offrir à Sèvres ou à Paris 15, toute l'année.
          </p>

          {/* Confiance : valeurs de siteConfig, aucun chiffre en dur */}
          <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-offwhite/90 bg-white/10 border border-offwhite/20 rounded-full px-4 py-2">
            <span className="inline-flex items-center gap-1">
              <IconStar className="w-4 h-4 text-amber-300" />
              <strong>Note {frNum(PARIS15_RATING.ratingValue)}/5 sur Google</strong> · {PARIS15_RATING.reviewCount} avis (Paris 15)
            </span>
            <span aria-hidden="true" className="opacity-50">|</span>
            <span>
              <strong>{frNum(SEVRES_RATING.ratingValue)}/5</strong> · {SEVRES_RATING.reviewCount} avis (Sèvres)
            </span>
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <GiftCardLink
              href={DEMANDE}
              placement="bouton_formulaire"
              className="inline-flex items-center gap-2 bg-offwhite text-primary px-8 py-4 rounded-full font-bold shadow-xl hover:bg-white transition"
            >
              <IconGift className="w-5 h-5" /> Offrir un drainage
            </GiftCardLink>
            <GiftPhoneLink className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-offwhite border border-offwhite/50 bg-white/10 hover:bg-white/20 transition-colors">
              <IconPhone className="w-5 h-5" /> {PHONE}
            </GiftPhoneLink>
          </div>
        </div>
      </section>

      {/* ================= C'EST QUOI ? ================= */}
      <GiftDrainageIntro />

      {/* ================= LES 2 FORMULES ================= */}
      <section id="formules" className="py-16 px-6 bg-offwhite">
        <FadeInNoShift>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-primary text-center">
              Deux formules au choix
            </h2>
            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <div className="bg-cream rounded-3xl p-8 border border-cream-border shadow-md flex flex-col">
                <div className="w-14 h-14 bg-white text-secondary rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <IconDroplets className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-ink">Une séance de drainage</h3>
                <p className="mt-3 text-graywarm flex-grow">
                  Séance de 90 minutes (dont 60 minutes de drainage Renata França
                  corps entier), sensation de légèreté immédiate. Très apprécié
                  pour un post-partum, un anniversaire ou avant un grand événement.
                </p>
                <p className="mt-5 text-lg font-bold text-ink">160 € à Paris 15 · 180 € à Sèvres</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <GiftCardLink href="#demande-seance" placement="bouton_formulaire" className={BTN_PRIMARY}>
                    <IconGift className="w-5 h-5" /> Offrir un drainage
                  </GiftCardLink>
                  <GiftPhoneLink className={BTN_SECONDARY} aria-label={`Appeler Hilary au ${PHONE}`}>
                    <IconPhone className="w-4 h-4" /> Par téléphone
                  </GiftPhoneLink>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-light/70 shadow-md flex flex-col">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <IconSparkle className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-primary">Une cure de 5 séances</h3>
                <p className="mt-3 text-graywarm flex-grow">
                  Le cadeau d'exception : des résultats durables sur la rétention d'eau,
                  la silhouette et l'énergie. Un vrai programme bien-être
                  étalé sur plusieurs semaines.
                </p>
                <p className="mt-5 text-lg font-bold text-primary">800 € · valable 12 mois</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <GiftCardLink href="#demande-cure" placement="bouton_formulaire" className={BTN_PRIMARY}>
                    <IconGift className="w-5 h-5" /> Offrir un drainage
                  </GiftCardLink>
                  <GiftPhoneLink className={BTN_SECONDARY} aria-label={`Appeler Hilary au ${PHONE}`}>
                    <IconPhone className="w-4 h-4" /> Par téléphone
                  </GiftPhoneLink>
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-sm text-graywarm">
              <Link href="/tarifs" className="underline underline-offset-4 text-secondary hover:text-primary">
                Voir tous les tarifs
              </Link>
            </p>
          </div>
        </FadeInNoShift>
      </section>

      {/* ================= FORMULAIRE DE DEMANDE ================= */}
      <section id="demande" className="relative py-16 px-6 bg-light scroll-mt-24">
        {/* Ancres de présélection de la formule (lues par GiftRequestForm) */}
        <span id="demande-seance" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
        <span id="demande-cure" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-primary text-center">Demander ma carte cadeau</h2>
          <p className="mt-3 text-center text-graywarm">
            Remplissez ce formulaire : Hilary vous recontacte pour le règlement, puis prépare la carte cadeau.
          </p>
          <div className="mt-8 bg-white rounded-3xl border border-light/70 shadow-md p-6 sm:p-8">
            <GiftRequestForm />
          </div>
        </div>
      </section>

      {/* ================= COMMENT ÇA MARCHE ================= */}
      <section className="py-16 px-6 bg-offwhite">
        <FadeInNoShift>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-primary text-center">
              Comment ça marche ?
            </h2>
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {STEPS.map((c) => (
                <div key={c.step} className="bg-white rounded-2xl border border-light/70 p-6 shadow-sm">
                  <p className="text-xs uppercase tracking-[0.25em] text-secondary">{c.step}</p>
                  <p className="mt-3 text-base text-graywarm leading-relaxed">{c.text}</p>
                </div>
              ))}
            </div>

            {/* Occasions */}
            <div className="mt-12 bg-white rounded-3xl border border-light/70 p-8 shadow-sm">
              <h3 className="text-xl font-semibold text-primary text-center">
                Pour quelles occasions ?
              </h3>
              <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {OCCASIONS.map((o) => (
                  <p key={o} className="flex items-center gap-2 text-sm text-graywarm">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <IconCheck className="w-3.5 h-3.5" />
                    </span>
                    {o}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </FadeInNoShift>
      </section>

      {/* ================= CTA FINAL ================= */}
      <section className="py-16 md:py-20 px-6 bg-light">
        <FadeInNoShift>
          <div className="max-w-4xl mx-auto bg-cream border border-cream-border rounded-3xl shadow-md text-center p-10 md:p-14">
            <span className="mx-auto w-14 h-14 rounded-2xl bg-white text-secondary shadow-sm flex items-center justify-center mb-6">
              <IconGift className="w-7 h-7" />
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-primary">
              Prêt(e) à offrir du bien-être ?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-graywarm">
              Un message ou un appel suffit : Hilary prépare la carte cadeau et vous l'envoie par e-mail.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <GiftCardLink href={DEMANDE} placement="bouton_formulaire" className={BTN_PRIMARY}>
                <IconMail className="w-5 h-5" /> Offrir un drainage
              </GiftCardLink>
              <GiftPhoneLink className={BTN_SECONDARY}>
                <IconPhone className="w-5 h-5" /> {PHONE}
              </GiftPhoneLink>
            </div>
          </div>
        </FadeInNoShift>
      </section>

      <BackToTop />
    </div>
  );
}
