import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import Paris15Nav from "@/components/Paris15Nav";
import { IconCheck, IconMapPin } from "@/components/icons/UiIcons";
import {
  PARIS15_RATING,
  OPENING_HOURS_PARIS15,
  OPEN_DAYS_PARIS15_EN,
  HOURS_DISPLAY_PARIS15_EN,
} from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";

export const metadata = {
  title: "Osteopath in Paris 15 – rue Letellier Clinic, English Spoken",
  description:
    "Osteopath in Paris 15, 28 rue Letellier, near Commerce and La Motte-Picquet metro. Infants, pregnancy, adults and athletes. English spoken. Book online on Doctolib.",
  alternates: hreflangForEn("/en/paris15"),
};

// Single source for the visible FAQ and the FAQPage schema (always identical)
const FAQ_PARIS15_EN = [
  {
    q: "Which patients are seen at the Paris 15 osteopathy clinic?",
    a: "The clinic sees adults, infants and children, pregnant women and new mothers, and athletes. Techniques are adapted to each age, each body type and the reason for the visit.",
  },
  {
    q: "What happens during an osteopathy consultation?",
    a: "A consultation includes a discussion of your reason for coming and your history, an assessment, then the appropriate hands-on treatment, with advice for your daily life.",
  },
  {
    q: "How much does a consultation cost in Paris 15? Is it reimbursed?",
    a: "An adult consultation is €70, infants and children up to 12 are €50, Sundays and public holidays €90, and the post-natal mother + baby offer €100. An invoice is provided after each session: many French complementary health insurers (mutuelles) cover part of osteopathy sessions, depending on your policy.",
  },
  {
    q: "How do I get to the clinic on rue Letellier?",
    a: "The clinic is at 28 rue Letellier, 75015 Paris, about a 3-minute walk from Commerce (line 8), Émile Zola (line 10) and La Motte-Picquet – Grenelle (lines 6, 8 and 10) metro stations. Parents with strollers are easily accommodated.",
  },
  {
    q: "How do I book an appointment in Paris 15?",
    a: `Appointments are booked online on Doctolib, 24/7, or by phone on +33 6 72 01 45 39. The Paris 15 clinic is open on ${OPEN_DAYS_PARIS15_EN}. English spoken.`,
  },
  {
    q: "Do you offer Renata França drainage in Paris 15?",
    a: "Yes. Hilary Farid offers Renata França drainage at the Paris 15 clinic (€160 for a full-body session) and in Sèvres. It is a wellbeing practice, different from medical lymphatic drainage prescribed and reimbursed in France.",
  },
];

const SPECIALTIES_EN = [
  {
    title: "Infants and babies",
    href: "/en/osteopathie/nourrisson",
    text: "Very gentle techniques, often while baby is asleep, for common concerns in the first months: digestive discomfort, crying, a head always turned to the same side, feeding difficulties. Parents stay throughout the session.",
  },
  {
    title: "Pregnancy and post-partum",
    href: "/en/osteopathie/femme-enceinte",
    text: "Care adapted to each trimester for the comfort of the back, pelvis and breathing, then after the birth to help the body find its bearings again. The mother + baby offer lets you come together.",
  },
  {
    title: "Adults: back, neck, sciatica",
    href: "/en/osteopathie",
    text: "Back or neck tension, discomfort along the leg, stiffness from screen work, tension headaches: the session looks for the mechanical origin of the discomfort to restore mobility.",
  },
  {
    title: "Athletes",
    href: "/en/osteopathie/sport",
    text: "Preparing for a competition, recovering after exercise, recurring joint or muscle discomfort: care adapted to your sport, from Champ-de-Mars runners to racket-sport players.",
  },
];

const PRICES_EN = [
  { label: "Adult consultation", price: "€70" },
  { label: "Infant and child (up to 12)", price: "€50" },
  { label: "Post-natal mother + baby offer", price: "€100" },
  { label: "Sundays and public holidays", price: "€90" },
  { label: "Renata França drainage, full body (Paris 15)", price: "€160" },
];

const PARIS15_SCHEMAS_EN = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.hilaryfarid-osteopathe.fr/#cabinet-paris15",
    name: "Osteopathy Clinic – Paris 15",
    description:
      "Hilary Farid's osteopathy clinic in Paris 15. Consultations for adults, infants, pregnant women and athletes. English spoken.",
    image: "https://www.hilaryfarid-osteopathe.fr/cabinet-paris15/cabinet-paris15-1.webp",
    url: "https://www.hilaryfarid-osteopathe.fr/en/paris15",
    telephone: "+33672014539",
    logo: "https://www.hilaryfarid-osteopathe.fr/hilary-logo.svg",
    priceRange: "€50 – €160",
    legalName: "Hilary Farid – Osteopath D.O.",
    taxID: "90179515300021",
    openingHoursSpecification: OPENING_HOURS_PARIS15,
    sameAs: [
      "https://www.doctolib.fr/osteopathe/paris/hilary-farid",
      "https://share.google/fQuSNhyJKa5uEN5gK",
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "28 Rue Letellier",
      addressLocality: "Paris",
      postalCode: "75015",
      addressRegion: "Île-de-France",
      addressCountry: "FR",
    },
    geo: { "@type": "GeoCoordinates", latitude: 48.847817, longitude: 2.296096 },
    aggregateRating: { "@type": "AggregateRating", ratingValue: PARIS15_RATING.ratingValue, reviewCount: PARIS15_RATING.reviewCount },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_PARIS15_EN.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const REASONS_EN = [
  "Back pain, lower back pain, sciatica",
  "Stiff neck and shoulders, torticollis",
  "Hip, knee or ankle pain",
  "Jaw tension and tension headaches",
  "Babies: digestive discomfort, sucking difficulties, head always turned to the same side",
  "Pregnancy and after the birth: back and pelvis",
];

const CARD = "bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8";

export default function Paris15EnPage() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PARIS15_SCHEMAS_EN) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative h-[65vh] w-full overflow-hidden">
        <Image
          src="/cabinet-paris15/cabinet-paris15-1.webp"
          alt="Osteopathy clinic in Paris 15 – Hilary Farid, 28 rue Letellier"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <div>{/* hero hors .reveal : visible dès le premier rendu (LCP) */}
            <h1 className="text-4xl md:text-5xl font-semibold text-offwhite drop-shadow-lg">
              Osteopath in Paris 15 – rue Letellier Clinic
            </h1>
            <p className="mt-4 text-offwhite text-lg md:text-xl max-w-2xl mx-auto">
              Infants, pregnancy, adults and athletes, 3 minutes from Commerce and La Motte-Picquet metro. English spoken.
            </p>
            <div className="mt-6 mb-8 flex flex-col items-center justify-center gap-1">
              <div className="flex text-amber-400 text-xl tracking-widest drop-shadow-md">★★★★★</div>
              <span className="text-offwhite/90 text-sm font-medium tracking-wide">
                {PARIS15_RATING.ratingValue}/5 on Google ({PARIS15_RATING.reviewCount} reviews)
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

      {/* ================= WRAPPER SUMMARY + CONTENT ================= */}
      <section className="bg-offwhite py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex gap-10">
          <Paris15Nav>
            {/* ===== SPECIALTIES ===== */}
            <SlideUp>
              <section id="specialites" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Osteopath in Paris 15: babies, pregnancy, adults and athletes
                </h2>
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                  {SPECIALTIES_EN.map((s) => (
                    <article key={s.title} className="rounded-xl bg-offwhite/60 border border-light/80 p-6">
                      <h3 className="text-xl font-semibold text-primary">{s.title}</h3>
                      <p className="mt-3 text-sm md:text-base text-graywarm leading-relaxed">{s.text}</p>
                      <Link href={s.href} className="inline-block mt-3 text-sm font-semibold text-secondary underline underline-offset-4 hover:text-primary transition">
                        Learn more →
                      </Link>
                    </article>
                  ))}
                </div>
                <h3 className="mt-10 text-xl font-semibold text-primary text-center">Common reasons for a visit</h3>
                <ul className="mt-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-3 text-graywarm text-base md:text-lg">
                  {REASONS_EN.map((m) => (
                    <li key={m} className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />{m}</li>
                  ))}
                </ul>
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    className="trigger-booking-modal inline-flex items-center gap-2 bg-doctolib text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base shadow-xl hover:bg-doctolib-dark transition-all transform hover:-translate-y-1"
                  >
                    Book via Doctolib
                  </button>
                </div>
              </section>
            </SlideUp>

            {/* ===== YOUR OSTEOPATH ===== */}
            <SlideUp>
              <section id="osteopathe" className={CARD}>
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-semibold text-primary">Your Osteopath – Hilary Farid</h2>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6">
                      A qualified Osteopath D.O., I care for patients in the 15th arrondissement with a personalised,
                      caring approach that pays attention to where discomfort comes from.
                    </p>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-4">
                      Consultations are for adults, infants, pregnant women, children and athletes, with techniques
                      adapted to every age and body type. English spoken.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-sm h-[450px] rounded-xl shadow-xl overflow-hidden">
                      <Image
                        src="/cabinet-paris15/hilary-paris15.webp"
                        alt="Hilary Farid, Osteopath D.O. at the Paris 15 clinic"
                        fill
                        loading="lazy"
                        sizes="(max-width: 768px) 90vw, 400px"
                        className="object-cover"
                      />
                    </div>
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ===== HOW A CONSULTATION WORKS ===== */}
            <SlideUp>
              <section id="consultation" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  What happens during a consultation in Paris 15?
                </h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 max-w-3xl mx-auto text-center">
                  A consultation includes <strong>a discussion, an assessment and then the appropriate hands-on treatment</strong>.
                  For a first visit, wear comfortable clothing and bring any recent test reports (X-ray, MRI) or your
                  child&apos;s health record.
                </p>
                <ol className="mt-8 grid md:grid-cols-2 gap-6">
                  {[
                    ["Discussion", "We talk about why you are coming, your history, your activity and your daily life, to understand what brings you in."],
                    ["Assessment", "Mobility tests, posture observation and gentle palpation help identify areas of tension and how they relate to each other."],
                    ["Treatment", "Gentle hands-on techniques (soft-tissue, cranial, visceral or joint), chosen according to your age, your comfort and how you feel."],
                    ["Advice", "You leave with simple advice for daily life (posture, movement, carrying for babies) and, if needed, a follow-up suggestion."],
                  ].map(([title, text], i) => (
                    <li key={title} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-primary">{title}</p>
                        <p className="text-sm md:text-base text-graywarm mt-1 leading-relaxed">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-graywarm text-center max-w-3xl mx-auto">
                  Osteopathy does not replace medical advice. If you have an unusual symptom, a fever or intense pain,
                  see your doctor first.
                </p>
              </section>
            </SlideUp>

            {/* ===== CLINIC + GALLERY ===== */}
            <SlideUp>
              <section id="cabinet" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  An osteopathy clinic in the heart of the 15th arrondissement
                </h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 text-center max-w-3xl mx-auto">
                  The Paris 15 osteopathy clinic welcomes you in a <strong>calm, bright and soothing</strong> space,
                  designed to help you relax and to allow precise osteopathic work in the best conditions.
                </p>
                <p className="text-sm text-graywarm bg-offwhite border border-light/60 rounded-xl px-4 py-3 mt-6 mb-10 max-w-3xl mx-auto">
                  <strong className="text-primary">In short:</strong> Hilary Farid, Osteopath D.O., sees patients at
                  28 rue Letellier (Paris 15): adults, infants, pregnant women and athletes. Consultations from €50
                  (child) and €70 (adult). Book online on Doctolib. English spoken.
                </p>
                <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                  {[
                    { file: "cabinet-paris15-1.webp", label: "Consultation room at the Paris 15 clinic – Hilary Farid osteopath" },
                    { file: "cabinet-paris15-2.webp", label: "Treatment table, Paris 15 osteopathy clinic – Hilary Farid" },
                    { file: "cabinet-paris15-3.webp", label: "Waiting room of the Paris 15 osteopathy clinic, rue Letellier" },
                  ].map((img, i) => (
                    <div key={i} className="relative w-full h-[200px] md:h-[240px] rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                      <Image
                        src={`/cabinet-paris15/${img.file}`}
                        alt={img.label}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ===== PATIENT REVIEWS ===== */}
            <SlideUp>
              <section id="avis" className={`${CARD} text-center`}>
                <h2 className="text-3xl font-semibold text-primary">What patients say</h2>
                <p className="mt-3 text-graywarm">
                  The Paris 15 clinic is rated <strong>{PARIS15_RATING.ratingValue}/5 on Google</strong>, from{" "}
                  {PARIS15_RATING.reviewCount} reviews.
                </p>
                <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
                  <article className="p-6 rounded-xl bg-offwhite/50 border border-light/80 shadow-sm">
                    <div className="flex text-amber-400 text-sm mb-3">★★★★★</div>
                    <p className="text-graywarm italic text-sm md:text-base leading-relaxed">
                      "Consultation at the Paris 15 clinic, rue Letellier. Hilary is very professional, attentive and effective. My neck pain disappeared after the 2nd session. I highly recommend."
                    </p>
                    <p className="mt-4 font-semibold text-primary text-sm">— Claire M. (Osteopathy, Paris 15)</p>
                  </article>
                  <article className="p-6 rounded-xl bg-offwhite/50 border border-light/80 shadow-sm">
                    <div className="flex text-amber-400 text-sm mb-3">★★★★★</div>
                    <p className="text-graywarm italic text-sm md:text-base leading-relaxed">
                      "I brought my infant daughter in for reflux and plagiocephaly. Hilary is wonderful with babies, very gentle and reassuring. The clinic in the 15th is calm and well located near the metro."
                    </p>
                    <p className="mt-4 font-semibold text-primary text-sm">— Amandine R. (Infant Osteopathy, Paris 15)</p>
                  </article>
                </div>
                <div className="mt-8">
                  <Link href="/en/temoignages" className="inline-block text-secondary font-medium underline underline-offset-4 hover:text-primary transition">
                    Read all reviews
                  </Link>
                </div>
              </section>
            </SlideUp>

            {/* ===== PRICES ===== */}
            <SlideUp>
              <section id="tarifs" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Prices at the Paris 15 clinic</h2>
                <ul className="mt-8 max-w-2xl mx-auto divide-y divide-light">
                  {PRICES_EN.map((t) => (
                    <li key={t.label} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-graywarm text-base">{t.label}</span>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">{t.price}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-graywarm text-center max-w-2xl mx-auto">
                  An invoice is provided after each osteopathy consultation: many French mutuelles reimburse part of
                  it, depending on your policy. Renata França drainage is a wellbeing service and is not reimbursed.
                </p>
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
                  <Link href="/en/drainage/paris15" className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    Renata França drainage in Paris 15 →
                  </Link>
                </div>
              </section>
            </SlideUp>

            {/* ===== WHY ===== */}
            <SlideUp>
              <section id="pourquoi" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Why choose the Paris 15 clinic?</h2>
                <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto mt-12 items-center">
                  <ul className="space-y-4 text-graywarm text-base md:text-lg">
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Modern, bright and recently renovated clinic</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Adults, infants, pregnant women &amp; athletes</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Located in a lively, accessible and safe neighbourhood</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Calm atmosphere conducive to relaxation</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Personalised care centred on your history, English spoken</li>
                  </ul>
                  <div className="relative w-full h-[260px] md:h-[300px] rounded-lg overflow-hidden shadow-xl">
                    <Image
                      src="/cabinet-paris15/cabinet-paris15-2.webp"
                      alt="Paris 15 osteopathy clinic room – bright and soothing"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ===== ADDRESS, ACCESS & HOURS ===== */}
            <SlideUp>
              <section id="acces" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Address, access and opening hours</h2>
                <div className="mt-8 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-graywarm">
                  <div>
                    <p className="text-base md:text-lg">
                      <IconMapPin className="w-5 h-5 text-primary inline-block align-text-bottom mr-1" />
                      <strong>28 Rue Letellier, 75015 Paris</strong>
                    </p>
                    <ul className="mt-4 space-y-2 text-sm md:text-base">
                      <li><strong className="text-primary">Commerce metro</strong> (line 8): about a 3-minute walk</li>
                      <li><strong className="text-primary">La Motte-Picquet – Grenelle metro</strong> (lines 6, 8 and 10)</li>
                      <li><strong className="text-primary">Émile Zola metro</strong> (line 10)</li>
                      <li>Stroller-friendly access</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Clinic opening hours</p>
                    <ul className="mt-3 space-y-1 text-sm md:text-base">
                      {HOURS_DISPLAY_PARIS15_EN.map((h) => (
                        <li key={h.day} className="flex justify-between gap-4 border-b border-light/60 py-1">
                          <span>{h.day}</span>
                          <span className={h.hours === "Closed" ? "text-graywarm/70" : "text-primary font-medium"}>{h.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-10 rounded-lg overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.402089969294!2d2.2935342!3d48.8474188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6701a1b3b4a3b%3A0x0000000000000000!2s28%20Rue%20Letellier%2C%2075015%20Paris!5e0!3m2!1sen!2sfr!4v1700000000000!5m2!1sen!2sfr"
                    className="w-full h-80 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Paris 15 osteopathy clinic location – 28 rue Letellier"
                  />
                </div>
              </section>
            </SlideUp>

            {/* ===== FAQ ===== */}
            <SlideUp>
              <section id="faq" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Frequently asked questions – Osteopath in Paris 15
                </h2>
                <div className="mt-10 space-y-6">
                  {FAQ_PARIS15_EN.map(({ q, a }) => (
                    <details key={q} className="bg-offwhite/80 border rounded-xl p-4 shadow-sm">
                      <summary className="font-semibold text-primary cursor-pointer">{q}</summary>
                      <p className="mt-2 text-graywarm text-sm md:text-base">{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ===== FINAL CTA ===== */}
            <FadeIn>
              <section className="bg-offwhite border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
                <h2 className="text-3xl font-semibold text-primary">Book an Appointment in Paris 15</h2>
                <p className="mt-3 text-graywarm">
                  Book online on Doctolib, 24/7. Consultations on {OPEN_DAYS_PARIS15_EN}.
                </p>
                <button
                  type="button"
                  className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
                >
                  Book on Doctolib
                </button>
              </section>
            </FadeIn>
          </Paris15Nav>
        </div>
      </section>

      <BackToTop />
    </main>
  );
}
