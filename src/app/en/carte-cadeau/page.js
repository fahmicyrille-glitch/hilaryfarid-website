// src/app/en/carte-cadeau/page.js — Server Component
// "Give a drainage session": gift card sold all year round, sent by email
// after a request (form on the page or phone). No online payment.
// The root layout already provides <main>: this page uses a <div>.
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

const PAGE_URL = "https://www.hilaryfarid-osteopathe.fr/en/carte-cadeau";
// Boutons « Offrir un drainage » : vers le formulaire de la page (#demande).
// Les boutons des cartes de formule présélectionnent la formule (#demande-seance / #demande-cure).
const DEMANDE = "#demande";

const SCHEMA = [
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${PAGE_URL}#page`,
    url: PAGE_URL,
    inLanguage: "en",
    name: "Give a Renata França drainage session – Gift card",
    description:
      "Give a single session or a course of 5 Renata França drainage sessions, in Sèvres or Paris 15, all year round.",
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.hilaryfarid-osteopathe.fr/en" },
        { "@type": "ListItem", position: 2, name: "Give a drainage session", item: PAGE_URL },
      ],
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.hilaryfarid-osteopathe.fr/carte-cadeau#service",
    name: "Give a Renata França drainage session",
    serviceType: "Renata França Drainage Gift Card",
    provider: { "@type": "Person", "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: ["Sèvres", "Paris 15"],
    description:
      "Gift card for a single session or a course of 5 Renata França drainage sessions, valid for 12 months at the Sèvres and Paris 15 clinics.",
  },
];

const OCCASIONS = [
  "Birthday or celebration",
  "Birth & post-partum",
  "A thank-you or thoughtful gesture",
  "Preparing for an event (wedding, photoshoot…)",
  "Sports recovery",
  "Simply to feel good",
];

const STEPS = [
  { step: "1. Fill in the request", text: "Option, clinic, the person's first name." },
  { step: "2. Pay", text: "By bank transfer, or in cash when you drop by the practice." },
  { step: "3. Hilary sends the card", text: "By email, to you so you can give it yourself, or directly to the person." },
  { step: "4. The person books", text: "On Doctolib or by phone, in Sèvres or Paris 15, within 12 months." },
];

const BTN_PRIMARY =
  "inline-flex items-center justify-center gap-2 bg-primary text-offwhite font-bold px-7 py-3.5 rounded-full shadow-md hover:bg-secondary transition";
const BTN_SECONDARY =
  "inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-primary/30 text-primary font-semibold hover:bg-primary/5 transition-colors";

export default function CarteCadeauEnPage() {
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
            Give a Renata França drainage session
          </h1>
          <p className="mt-5 text-lg text-offwhite/90 max-w-2xl mx-auto">
            The wellness gift that truly delights: a single session or a course of
            Renata França drainage, to give in Sèvres or Paris 15, all year round.
          </p>

          {/* Trust: values from siteConfig, no hard-coded figures */}
          <p className="mt-5 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-offwhite/90 bg-white/10 border border-offwhite/20 rounded-full px-4 py-2">
            <span className="inline-flex items-center gap-1">
              <IconStar className="w-4 h-4 text-amber-300" />
              <strong>Rated {PARIS15_RATING.ratingValue}/5 on Google</strong> · {PARIS15_RATING.reviewCount} reviews (Paris 15)
            </span>
            <span aria-hidden="true" className="opacity-50">|</span>
            <span>
              <strong>{SEVRES_RATING.ratingValue}/5</strong> · {SEVRES_RATING.reviewCount} reviews (Sèvres)
            </span>
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <GiftCardLink
              href={DEMANDE}
              placement="bouton_formulaire"
              className="inline-flex items-center gap-2 bg-offwhite text-primary px-8 py-4 rounded-full font-bold shadow-xl hover:bg-white transition"
            >
              <IconGift className="w-5 h-5" /> Give a drainage session
            </GiftCardLink>
            <GiftPhoneLink className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-offwhite border border-offwhite/50 bg-white/10 hover:bg-white/20 transition-colors">
              <IconPhone className="w-5 h-5" /> {PHONE}
            </GiftPhoneLink>
          </div>
        </div>
      </section>

      {/* ================= WHAT IS IT? ================= */}
      <GiftDrainageIntro isEn />

      {/* ================= THE 2 OPTIONS ================= */}
      <section id="formules" className="py-16 px-6 bg-offwhite">
        <FadeInNoShift>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-primary text-center">
              Two options to choose from
            </h2>
            <div className="mt-10 grid md:grid-cols-2 gap-8">
              <div className="bg-cream rounded-3xl p-8 border border-cream-border shadow-md flex flex-col">
                <div className="w-14 h-14 bg-white text-secondary rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <IconDroplets className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-ink">A drainage session</h3>
                <p className="mt-3 text-graywarm flex-grow">
                  A 90-minute session (including 60 minutes of full-body
                  Renata França drainage), an immediate feeling of lightness.
                  Very popular for post-partum, a birthday, or ahead of a big event.
                </p>
                <p className="mt-5 text-lg font-bold text-ink">€160 in Paris 15 · €180 in Sèvres</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <GiftCardLink href="#demande-seance" placement="bouton_formulaire" className={BTN_PRIMARY}>
                    <IconGift className="w-5 h-5" /> Give a drainage session
                  </GiftCardLink>
                  <GiftPhoneLink className={BTN_SECONDARY} aria-label={`Call Hilary on ${PHONE}`}>
                    <IconPhone className="w-4 h-4" /> By phone
                  </GiftPhoneLink>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-8 border border-light/70 shadow-md flex flex-col">
                <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                  <IconSparkle className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-primary">A course of 5 sessions</h3>
                <p className="mt-3 text-graywarm flex-grow">
                  The exceptional gift: lasting results for water retention,
                  silhouette and energy. A true wellness programme
                  spread over several weeks.
                </p>
                <p className="mt-5 text-lg font-bold text-primary">€800 · valid for 12 months</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <GiftCardLink href="#demande-cure" placement="bouton_formulaire" className={BTN_PRIMARY}>
                    <IconGift className="w-5 h-5" /> Give a drainage session
                  </GiftCardLink>
                  <GiftPhoneLink className={BTN_SECONDARY} aria-label={`Call Hilary on ${PHONE}`}>
                    <IconPhone className="w-4 h-4" /> By phone
                  </GiftPhoneLink>
                </div>
              </div>
            </div>
            <p className="mt-6 text-center text-sm text-graywarm">
              <Link href="/en/tarifs" className="underline underline-offset-4 text-secondary hover:text-primary">
                See all pricing
              </Link>
            </p>
          </div>
        </FadeInNoShift>
      </section>

      {/* ================= REQUEST FORM ================= */}
      <section id="demande" className="relative py-16 px-6 bg-light scroll-mt-24">
        {/* Ancres de présélection de la formule (lues par GiftRequestForm) */}
        <span id="demande-seance" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
        <span id="demande-cure" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-semibold text-primary text-center">Request my gift card</h2>
          <p className="mt-3 text-center text-graywarm">
            Fill in this form: Hilary gets back to you about payment, then prepares the gift card.
          </p>
          <div className="mt-8 bg-white rounded-3xl border border-light/70 shadow-md p-6 sm:p-8">
            <GiftRequestForm isEn />
          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section className="py-16 px-6 bg-offwhite">
        <FadeInNoShift>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-semibold text-primary text-center">
              How does it work?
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
                For which occasions?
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

      {/* ================= FINAL CTA ================= */}
      <section className="py-16 md:py-20 px-6 bg-light">
        <FadeInNoShift>
          <div className="max-w-4xl mx-auto bg-cream border border-cream-border rounded-3xl shadow-md text-center p-10 md:p-14">
            <span className="mx-auto w-14 h-14 rounded-2xl bg-white text-secondary shadow-sm flex items-center justify-center mb-6">
              <IconGift className="w-7 h-7" />
            </span>
            <h2 className="text-3xl md:text-4xl font-semibold text-primary">
              Ready to give the gift of wellness?
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-graywarm">
              Just a message or a call: Hilary prepares the gift card and sends it to you by email.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <GiftCardLink href={DEMANDE} placement="bouton_formulaire" className={BTN_PRIMARY}>
                <IconMail className="w-5 h-5" /> Give a drainage session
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
