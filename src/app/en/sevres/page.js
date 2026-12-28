import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import SevresNav from "@/components/SevresNav";
import { IconCheck, IconMapPin } from "@/components/icons/UiIcons";
import ClinicReviews from "@/components/ClinicReviews";
import { CLINICS, SEVRES_RATING, OPEN_DAYS_SEVRES_EN, HOURS_DISPLAY_SEVRES_EN, clinicSchema } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

export const metadata = {
  title: "Osteopathy Clinic in Sèvres — English Spoken",
  description:
    "Hilary Farid's osteopathy clinic in Sèvres (92310), near Paris. Consultations for adults, infants, pregnant women, athletes and seniors. English spoken.",
  alternates: hreflangForEn("/en/sevres"),
};

const P = CLINICS.sevres.prices;

// Single source for the displayed FAQ and the FAQPage schema (always identical)
const FAQ_SEVRES = [
  {
    q: "What kind of patients does the Sèvres clinic see?",
    a: "The clinic welcomes adults, infants, pregnant women, athletes and seniors for musculoskeletal pain, functional issues or preventive follow-up.",
  },
  {
    q: "How do I get to the clinic by public transport?",
    a: "The clinic is at 104 Grande Rue, 92310 Sèvres, a 1-minute walk from the \"Square de la Forge\" stop (bus 426) and 3 minutes from the \"Place Gabriel Péri\" stop (bus 171). Sèvres Rive Gauche station (Transilien N) and Sèvres – Ville-d'Avray station (Transilien L and U) are about a 12- and 14-minute walk away. From Pont de Sèvres metro (line 9) or the T2 tram (Musée de Sèvres), take bus 426 or 171, about 7 minutes.",
  },
  {
    q: "Can I bring a stroller or my infant?",
    a: "Yes, the clinic is perfectly set up to welcome infants and parents with strollers.",
  },
  {
    q: "How much does a consultation in Sèvres cost?",
    a: `An adult consultation is €${P.adult}, infants and children up to 12 are €${P.child}, Sundays and public holidays are €${P.sunday}, and the post-natal mother + baby offer is €${P.postnatal}. An invoice is provided for your insurance.`,
  },
  {
    q: "How do I book an appointment at the Sèvres clinic?",
    a: `Appointments are booked via Doctolib or by phone. The Sèvres clinic is open on ${OPEN_DAYS_SEVRES_EN}. English spoken.`,
  },
  {
    q: "Do you offer Renata França drainage in Sèvres?",
    a: `Yes, at €${P.drainage} per full-body session. Renata França drainage is a specific manual technique, different from medical lymphatic drainage reimbursed by French Social Security.`,
  },
];

const SERVICES = [
  {
    title: "Babies and young children",
    links: [["/en/osteopathie/nourrisson", "Osteopath for babies"], ["/en/osteopathie/plagiocephalie", "Flat head"], ["/en/osteopathie/freins-restrictifs", "Tongue-tie and lip-tie"]],
    text: "Does your baby always turn their head to the same side, struggle to feed or seem tense? The techniques are very gentle and you stay by their side. Remember to bring their health record.",
  },
  {
    title: "Pregnancy and after birth",
    links: [["/en/osteopathie/femme-enceinte", "Osteopathy and pregnancy"]],
    text: "Back, pelvis, breathing: the consultation is adapted to your stage of pregnancy and to the weeks after the birth. A mother + baby offer lets you come together.",
  },
  {
    title: "Adults and seniors",
    links: [["/en/osteopathie", "All reasons to consult"]],
    text: "Back pain, stiff neck, sciatica, tension after a long day sitting: the assessment helps understand where the discomfort comes from before choosing the techniques.",
  },
  {
    title: "Athletes",
    links: [["/en/osteopathie/sport", "Sports osteopathy"]],
    text: "Running, cycling, swimming or gym: support before an event, when getting back into training, or when discomfort returns during exercise.",
  },
  {
    title: "Renata França drainage",
    links: [["/en/drainage/sevres", "Renata França drainage in Sèvres"]],
    text: `The Brazilian method, practised on the whole body, for a feeling of lightness. A session is €${P.drainage} at the Grande Rue clinic. It is a wellbeing practice, separate from osteopathy.`,
  },
];

const STEPS = [
  ["Your request", "We start by talking about what brings you in, your history and your habits. Recent test reports are useful if you have any."],
  ["The examination", "Observation, mobility tests and palpation help locate the tension and check that osteopathy is suitable for your situation."],
  ["The treatment", "Techniques are chosen with you, according to your age and comfort. Say so at any time if something feels uncomfortable."],
  ["What comes next", "You leave with advice to apply at home. Another appointment is only suggested if it is useful."],
];

const PRICES = [
  ["Adult consultation", P.adult],
  ["Infant and child (up to 12)", P.child],
  ["Post-natal mother + baby offer", P.postnatal],
  ["Sundays and public holidays", P.sunday],
  ["Renata França drainage, full body", P.drainage],
  ["Course of 5 Renata França drainage sessions", P.drainageCourse],
];

const SEVRES_SCHEMAS_EN = [
  clinicSchema("sevres", {
    withRating: true,
    extra: {
      description:
        "Hilary Farid's osteopathy clinic in Sèvres. Consultations for adults, infants, pregnant women, athletes and seniors. English spoken.",
    },
  }),
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_SEVRES.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

export default function SevresEnPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SEVRES_SCHEMAS_EN) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative h-[65vh] w-full overflow-hidden">
        <Image
          src="/cabinet-sevres/hilary-sevres.webp"
          alt="Osteopathy clinic in Sèvres – Hilary Farid, 104 Grande Rue"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <div>{/* hero hors .reveal : visible dès le premier rendu (LCP) */}
            <h1 className="text-4xl md:text-5xl font-semibold text-offwhite drop-shadow-lg">
              Osteopath in Sèvres (92310) – 104 Grande Rue
            </h1>
            <p className="mt-4 text-offwhite text-lg md:text-xl max-w-2xl mx-auto">
              A modern, calm and bright space designed for your wellbeing. English spoken.
            </p>
            <div className="mt-6 mb-8 flex flex-col items-center justify-center gap-1">
              <div className="flex text-amber-400 text-xl tracking-widest drop-shadow-md">★★★★★</div>
              <span className="text-offwhite/90 text-sm font-medium tracking-wide">
                {SEVRES_RATING.ratingValue}/5 on Google ({SEVRES_RATING.reviewCount} reviews)
              </span>
            </div>
            <button
              type="button"
              className="trigger-booking-modal inline-flex items-center gap-2 bg-doctolib text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base shadow-xl hover:bg-doctolib-dark transition-all transform hover:-translate-y-1"
            >
              Book via Doctolib
            </button>
          </div>
        </div>
      </section>

      {/* ================= WRAPPER : SUMMARY + CONTENT ================= */}
      <section className="bg-offwhite py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex gap-10">
          <SevresNav>
            {/* ======= SERVICES ======= */}
            <SlideUp>
              <section id="specialites" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Who is the Sèvres clinic for?</h2>
                <p className="mt-4 text-graywarm text-base md:text-lg text-center max-w-3xl mx-auto">
                  In the middle of the Grande Rue, the clinic sees people from Sèvres and neighbouring towns such as Meudon, Chaville and Boulogne-Billancourt.
                </p>
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                  {SERVICES.map((service) => (
                    <article key={service.title} className="rounded-xl bg-offwhite/60 border border-light/80 p-6">
                      <h3 className="text-xl font-semibold text-primary">{service.title}</h3>
                      <p className="mt-3 text-sm md:text-base text-graywarm leading-relaxed">{service.text}</p>
                      <ul className="mt-2 flex flex-wrap gap-x-5">
                        {service.links.map(([href, label]) => (
                          <li key={href}>
                            <Link href={href} className="inline-flex items-center min-h-[44px] text-sm font-semibold text-secondary underline underline-offset-4 hover:text-primary transition">
                              {label} →
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ======= THE CLINIC + GALLERY ======= */}
            <SlideUp>
              <section id="cabinet" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">A soothing setting for quality care</h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 mb-10 text-center max-w-3xl mx-auto">
                  The Sèvres osteopathy clinic was designed to offer a
                  <strong> bright, warm space conducive to relaxation.</strong> Every detail has been thought through to welcome you in the best conditions.
                </p>
                <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                  {[
                    { file: "cabinet-sevres-1.webp", label: "Consultation room at the Sèvres osteopathy clinic – Hilary Farid" },
                    { file: "cabinet-sevres-2.webp", label: "Treatment table at the Sèvres clinic – Hilary Farid" },
                    { file: "cabinet-sevres-3.webp", label: "Waiting room at the Sèvres osteopathy clinic – 104 Grande Rue" },
                  ].map((img, i) => (
                    <div key={i} className="relative w-full h-[200px] md:h-[240px] rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                      <Image
                        src={`/cabinet-sevres/${img.file}`}
                        alt={img.label}
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ======= YOUR OSTEOPATH ======= */}
            <SlideUp>
              <section id="osteopathe" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-semibold text-primary">Your Osteopath – Hilary Farid</h2>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6">
                      A qualified Osteopath D.O., I welcome you at the Sèvres clinic with a comprehensive, gentle and personalised approach — in English or French.
                      My goal is to understand the root cause of your pain to provide lasting relief, while respecting your history and your body.
                    </p>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-4">
                      Trained in structural, visceral, cranial and fascial techniques, I also support pregnant women, infants and athletes in their physical recovery.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-sm h-[450px] rounded-xl shadow-xl overflow-hidden">
                      <Image
                        src="/hilary.webp"
                        alt="Hilary Farid, Osteopath D.O. at the Sèvres clinic"
                        fill
                        className="object-cover"
                        loading="lazy"
                        sizes="(max-width: 768px) 90vw, 400px"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ======= CONSULTATION ======= */}
            <SlideUp>
              <section id="consultation" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">How your consultation in Sèvres works</h2>
                <ol className="mt-8 grid md:grid-cols-2 gap-6">
                  {STEPS.map(([title, text], i) => (
                    <li key={title} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                      <div>
                        <p className="font-semibold text-primary">{title}</p>
                        <p className="text-sm md:text-base text-graywarm mt-1 leading-relaxed">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-graywarm text-center max-w-3xl mx-auto">Osteopathy does not replace medical advice. If you have a fever, an unusual symptom or intense pain, see your doctor first.</p>
              </section>
            </SlideUp>

            {/* ======= PATIENT REVIEWS ======= */}
            <SlideUp>
              <section id="avis" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <ClinicReviews cabinet="sevres" lang="en" />
              </section>
            </SlideUp>

            {/* ======= PRICES ======= */}
            <SlideUp>
              <section id="tarifs" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Prices at the Sèvres clinic</h2>
                <ul className="mt-8 max-w-2xl mx-auto divide-y divide-light">
                  {PRICES.map(([label, price]) => (
                    <li key={label} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-graywarm text-base">{label}</span>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">€{price}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-graywarm text-center max-w-2xl mx-auto">An invoice is provided after each osteopathy consultation: depending on your policy, your insurance may cover part of it. Renata França drainage is not reimbursed.</p>
                <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                  <button
                    type="button"
                    className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-full font-semibold shadow-md hover:bg-doctolib-dark transition"
                  >
                    Book online
                  </button>
                  <Link href="/en/tarifs" className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    See all prices →
                  </Link>
                </div>
              </section>
            </SlideUp>

            {/* ======= WHY CONSULT HERE ======= */}
            <SlideUp>
              <section id="pourquoi" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Why choose the Sèvres clinic?</h2>
                <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto mt-12 items-center">
                  <ul className="space-y-4 text-graywarm text-base md:text-lg">
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Bright, modern and calming clinic</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Care adapted to adults, infants &amp; pregnant women</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Located right in the heart of Sèvres' Grande Rue</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Professional equipment and a premium treatment room</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Warm welcome, attentive listening, English spoken</li>
                  </ul>
                  <div className="relative w-full h-[260px] md:h-[300px] rounded-lg overflow-hidden shadow-xl">
                    <Image
                      src="/cabinet-sevres/cabinet-sevres-2.webp"
                      alt="Treatment room at the Sèvres osteopathy clinic – Grande Rue"
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ======= ADDRESS & ACCESS ======= */}
            <SlideUp>
              <section id="acces" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Address, access and hours</h2>
                <p className="text-center text-graywarm mt-4 text-base md:text-lg">
                  <IconMapPin className="w-5 h-5 text-primary inline-block align-text-bottom mr-1" /><strong>104 Grande Rue, 92310 Sèvres, France</strong>
                  <br />
                  A 1-minute walk from bus 426 (Square de la Forge) and 3 minutes from bus 171 (Place Gabriel Péri).
                </p>
                <div className="mt-8 max-w-md mx-auto text-graywarm">
                  <h3 className="font-semibold text-primary text-center">Clinic hours</h3>
                  <ul className="mt-3 space-y-1 text-sm md:text-base">
                    {HOURS_DISPLAY_SEVRES_EN.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4 border-b border-light/60 py-1">
                        <span>{h.day}</span>
                        <span className={h.hours === "Closed" ? "text-graywarm" : "text-primary font-medium"}>{h.hours}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-10 rounded-lg overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2621.352230992681!2d2.2178991!3d48.8210789!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e67aa75a5a7d2b%3A0xa4bbd6f480c4e45f!2s104%20Grande%20Rue%2C%2092310%20S%C3%A8vres!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                    className="w-full h-80 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Sèvres osteopathy clinic location – 104 Grande Rue"
                  />
                </div>
              </section>
            </SlideUp>

            {/* ======= FAQ ======= */}
            <SlideUp>
              <section id="faq" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">FAQ – Sèvres Osteopathy Clinic</h2>
                <div className="mt-10 space-y-6">
                  {FAQ_SEVRES.map(({ q, a }) => (
                    <details key={q} className="bg-offwhite/80 border rounded-xl p-4 shadow-sm">
                      <summary className="font-semibold text-primary cursor-pointer">{q}</summary>
                      <p className="mt-2 text-graywarm text-sm md:text-base">{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ======= FINAL CTA ======= */}
            <FadeIn>
              <section className="bg-offwhite border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
                <h2 className="text-3xl font-semibold text-primary">Book an Appointment in Sèvres</h2>
                <p className="mt-3 text-graywarm">Consultations on {OPEN_DAYS_SEVRES_EN}.</p>
                <button
                  type="button"
                  className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
                >
                  Book via Doctolib
                </button>
              </section>
            </FadeIn>
          </SevresNav>
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
