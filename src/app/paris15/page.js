import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import Paris15Nav from "@/components/Paris15Nav";
import { IconCheck, IconMapPin } from "@/components/icons/UiIcons";
import { PARIS15_RATING, HOURS_DISPLAY_PARIS15, OPENING_HOURS_PARIS15, OPEN_DAYS_PARIS15_FR } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  alternates: hreflangFor("/paris15"),
};

// Une seule source pour la FAQ affichée et le schéma FAQPage (toujours identiques)
const FAQ_PARIS15 = [
  {
    q: "Quels patients sont reçus au cabinet d'ostéopathie de Paris 15 ?",
    a: "Le cabinet reçoit les adultes, les nourrissons et les enfants, les femmes enceintes ou jeunes mamans, et les sportifs. Les techniques sont adaptées à chaque âge, à chaque morphologie et au motif de consultation.",
  },
  {
    q: "Comment se déroule une consultation d'ostéopathie ?",
    a: "Une consultation comprend un échange sur votre motif et vos antécédents, un bilan, puis le traitement manuel adapté, avec des conseils pour votre quotidien.",
  },
  {
    q: "Combien coûte une consultation à Paris 15 ? Est-elle remboursée ?",
    a: "La consultation adulte est à 70 €, nourrisson et enfant jusqu'à 12 ans à 50 €, dimanche et jours fériés à 90 €, et l'offre post-accouchement maman + bébé à 100 €. Une facture est remise après chaque séance : de nombreuses mutuelles prennent en charge une partie des séances d'ostéopathie, selon votre contrat.",
  },
  {
    q: "Comment venir au cabinet de la rue Letellier ?",
    a: "Le cabinet se trouve au 28 rue Letellier, 75015 Paris, à environ 3 minutes à pied des métros Commerce (ligne 8), Émile Zola (ligne 10) et La Motte-Picquet – Grenelle (lignes 6, 8 et 10). L'accueil des parents avec poussette est facilité.",
  },
  {
    q: "Comment prendre rendez-vous à Paris 15 ?",
    a: `Les rendez-vous se prennent en ligne sur Doctolib, 24h/24, ou par téléphone au 06 72 01 45 39. Le cabinet de Paris 15 est ouvert le ${OPEN_DAYS_PARIS15_FR}.`,
  },
  {
    q: "Proposez-vous le drainage Renata França à Paris 15 ?",
    a: "Oui. Hilary Farid propose le drainage Renata França au cabinet de Paris 15 (160 € la séance corps entier) et à Sèvres. C'est une approche de bien-être, différente du drainage lymphatique médical prescrit et remboursé.",
  },
];

const SPECIALITES = [
  {
    title: "Nourrissons et bébés",
    href: "/osteopathie/nourrisson",
    text: "Des gestes très doux, souvent pendant que bébé dort, pour les motifs fréquents des premiers mois : inconfort digestif, pleurs, tête qui tourne toujours du même côté, difficultés de succion. Les parents restent présents tout au long de la séance.",
  },
  {
    title: "Grossesse et post-partum",
    href: "/osteopathie/femme-enceinte",
    text: "Un accompagnement adapté à chaque trimestre pour le confort du dos, du bassin et de la respiration, puis après l'accouchement pour aider le corps à retrouver ses repères. L'offre maman + bébé permet de consulter ensemble.",
  },
  {
    title: "Adultes : dos, nuque, sciatique",
    href: "/osteopathie",
    text: "Tensions dans le dos ou la nuque, gêne le long de la jambe, raideurs liées au travail sur écran, maux de tête de tension : la séance cherche l'origine mécanique de l'inconfort pour redonner de la mobilité.",
  },
  {
    title: "Sportifs",
    href: "/osteopathie/sport",
    text: "Préparation d'une compétition, récupération après l'effort, gêne articulaire ou musculaire qui revient : un suivi adapté à votre pratique, du coureur du Champ-de-Mars au pratiquant de sports de raquette.",
  },
];

const TARIFS_OSTEO = [
  { label: "Consultation adulte", price: "70 €" },
  { label: "Nourrisson et enfant (jusqu'à 12 ans)", price: "50 €" },
  { label: "Offre post-accouchement maman + bébé", price: "100 €" },
  { label: "Dimanche et jours fériés", price: "90 €" },
  { label: "Drainage Renata França, corps entier (Paris 15)", price: "160 €" },
];

const PARIS15_SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://www.hilaryfarid-osteopathe.fr/#cabinet-paris15",
    name: "Cabinet d'Ostéopathie – Paris 15",
    description:
      "Cabinet d'ostéopathie d'Hilary Farid à Paris 15. Consultations pour adultes, nourrissons, femmes enceintes et sportifs.",
    image: "https://www.hilaryfarid-osteopathe.fr/cabinet-paris15/cabinet-paris15-1.webp",
    url: "https://www.hilaryfarid-osteopathe.fr/paris15",
    telephone: "+33672014539",
    logo: "https://www.hilaryfarid-osteopathe.fr/hilary-logo.svg",
    priceRange: "50€ – 160€",
    legalName: "Hilary Farid – Ostéopathe DO",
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
    mainEntity: FAQ_PARIS15.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  },
];

const MOTIFS = [
  "Mal de dos, lombalgie, sciatique",
  "Torticolis, nuque et épaules raides",
  "Douleurs de hanche, de genou ou de cheville",
  "Mâchoire et maux de tête de tension",
  "Bébé : inconfort digestif, succion, tête tournée toujours du même côté",
  "Grossesse et après l'accouchement : dos et bassin",
];

const CARD = "bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8";

export default function Paris15Page() {
  return (
    <main>
      {/* JSON-LD inline — dans le HTML initial */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PARIS15_SCHEMAS) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative h-[65vh] w-full overflow-hidden">
        <Image
          src="/cabinet-paris15/cabinet-paris15-1.webp"
          alt="Cabinet d'ostéopathie Paris 15 – Hilary Farid, 28 rue Letellier"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <div>{/* hero hors .reveal : visible dès le premier rendu (LCP) */}
            <h1 className="text-4xl md:text-5xl font-semibold text-offwhite drop-shadow-lg">
              Ostéopathe Paris 15 – Cabinet rue Letellier
            </h1>
            <p className="mt-4 text-offwhite text-lg md:text-xl max-w-2xl mx-auto">
              Nourrissons, grossesse, adultes et sportifs, à 3 minutes des métros Commerce et La Motte-Picquet.
            </p>
            <div className="mt-6 mb-8 flex flex-col items-center justify-center gap-1">
              <div className="flex text-amber-400 text-xl tracking-widest drop-shadow-md">★★★★★</div>
              <span className="text-offwhite/90 text-sm font-medium tracking-wide">
                {PARIS15_RATING.ratingValue}/5 sur Google ({PARIS15_RATING.reviewCount} avis)
              </span>
            </div>
            <button
              type="button"
              className="trigger-booking-modal inline-flex items-center gap-2 bg-doctolib text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base shadow-xl hover:bg-doctolib-dark transition-all transform hover:-translate-y-1"
            >
              Prendre RDV Doctolib
            </button>
          </div>
        </div>
      </section>

      {/* ================= WRAPPER SOMMAIRE + CONTENU ================= */}
      <section className="bg-offwhite py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex gap-10">
          <Paris15Nav>
            {/* ===== SPÉCIALITÉS ===== */}
            <SlideUp>
              <section id="specialites" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Ostéopathe à Paris 15 : bébés, grossesse, adultes et sportifs
                </h2>
                <div className="mt-8 grid md:grid-cols-2 gap-6">
                  {SPECIALITES.map((s) => (
                    <article key={s.title} className="rounded-xl bg-offwhite/60 border border-light/80 p-6">
                      <h3 className="text-xl font-semibold text-primary">{s.title}</h3>
                      <p className="mt-3 text-sm md:text-base text-graywarm leading-relaxed">{s.text}</p>
                      <Link href={s.href} className="inline-block mt-3 text-sm font-semibold text-secondary underline underline-offset-4 hover:text-primary transition">
                        En savoir plus →
                      </Link>
                    </article>
                  ))}
                </div>
                <h3 className="mt-10 text-xl font-semibold text-primary text-center">Motifs de consultation fréquents</h3>
                <ul className="mt-6 max-w-4xl mx-auto grid md:grid-cols-2 gap-x-8 gap-y-3 text-graywarm text-base md:text-lg">
                  {MOTIFS.map((m) => (
                    <li key={m} className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />{m}</li>
                  ))}
                </ul>
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    className="trigger-booking-modal inline-flex items-center gap-2 bg-doctolib text-white px-8 py-4 rounded-full font-semibold text-sm md:text-base shadow-xl hover:bg-doctolib-dark transition-all transform hover:-translate-y-1"
                  >
                    Prendre RDV Doctolib
                  </button>
                </div>
              </section>
            </SlideUp>

            {/* ===== VOTRE OSTÉOPATHE ===== */}
            <SlideUp>
              <section id="osteopathe" className={CARD}>
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-semibold text-primary">Votre ostéopathe – Hilary Farid</h2>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6">
                      Ostéopathe DO diplômée, j'accompagne les patients du 15e arrondissement dans une
                      approche personnalisée, bienveillante et attentive à l'origine des inconforts.
                    </p>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-4">
                      Les consultations concernent les adultes, nourrissons, femmes enceintes, enfants
                      et sportifs, avec des techniques adaptées à chaque âge et chaque morphologie.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-sm h-[450px] rounded-xl shadow-xl overflow-hidden">
                      <Image
                        src="/cabinet-paris15/hilary-paris15.webp"
                        alt="Hilary Farid, ostéopathe D.O. au cabinet de Paris 15"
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

            {/* ===== DÉROULÉ D'UNE CONSULTATION ===== */}
            <SlideUp>
              <section id="consultation" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Comment se passe une consultation à Paris 15 ?
                </h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 max-w-3xl mx-auto text-center">
                  Une consultation comprend <strong>un échange, un bilan puis le traitement manuel adapté</strong>. Pour une première consultation,
                  prévoyez une tenue confortable et, si vous en avez, vos comptes rendus d'examens récents
                  (radio, IRM) ou le carnet de santé de votre enfant.
                </p>
                <ol className="mt-8 grid md:grid-cols-2 gap-6">
                  {[
                    ["Échange", "Nous parlons de votre motif de consultation, de vos antécédents, de votre activité et de votre quotidien, pour comprendre ce qui vous amène."],
                    ["Bilan", "Tests de mobilité, observation de la posture et palpation douce permettent de repérer les zones de tension et leurs liens entre elles."],
                    ["Séance", "Techniques manuelles douces (tissulaires, crâniennes, viscérales ou articulaires), choisies selon votre âge, votre confort et votre ressenti."],
                    ["Conseils", "Vous repartez avec des conseils simples pour le quotidien (posture, mouvements, portage pour les bébés) et, si besoin, une proposition de suivi."],
                  ].map(([titre, texte], i) => (
                    <li key={titre} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <div>
                        <p className="font-semibold text-primary">{titre}</p>
                        <p className="text-sm md:text-base text-graywarm mt-1 leading-relaxed">{texte}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-graywarm text-center max-w-3xl mx-auto">
                  L'ostéopathie ne remplace pas un avis médical. En cas de symptôme inhabituel, de fièvre ou de
                  douleur intense, consultez d'abord votre médecin.
                </p>
              </section>
            </SlideUp>

            {/* ===== LE CABINET + GALERIE ===== */}
            <SlideUp>
              <section id="cabinet" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Un cabinet d'ostéopathie au cœur du 15e arrondissement
                </h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 text-center max-w-3xl mx-auto">
                  Le cabinet d'ostéopathie de Paris 15 vous accueille dans un espace{" "}
                  <strong>calme, lumineux et apaisant</strong>, pensé pour favoriser la détente et
                  permettre un travail ostéopathique précis dans les meilleures conditions.
                </p>
                <p className="text-sm text-graywarm bg-offwhite border border-light/60 rounded-xl px-4 py-3 mt-6 mb-10 max-w-3xl mx-auto">
                  <strong className="text-primary">En bref :</strong> Hilary Farid, ostéopathe D.O., consulte au
                  28 rue Letellier (Paris 15) pour les adultes, les nourrissons, les femmes enceintes et les sportifs.
                  Consultation à partir de 50 € (enfant) et 70 € (adulte). Rendez-vous en ligne sur Doctolib.
                </p>
                <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                  {[
                    { file: "cabinet-paris15-1.webp", label: "Salle de consultation du cabinet Paris 15 – Hilary Farid ostéopathe" },
                    { file: "cabinet-paris15-2.webp", label: "Table de soin ostéopathie Paris 15 – cabinet Hilary Farid" },
                    { file: "cabinet-paris15-3.webp", label: "Salle d'attente du cabinet d'ostéopathie Paris 15 rue Letellier" },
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

            {/* ===== AVIS PATIENTS ===== */}
            <SlideUp>
              <section id="avis" className={`${CARD} text-center`}>
                <h2 className="text-3xl font-semibold text-primary">Ce que disent les patients</h2>
                <p className="mt-3 text-graywarm">
                  Le cabinet de Paris 15 est noté <strong>{PARIS15_RATING.ratingValue}/5 sur Google</strong>, sur{" "}
                  {PARIS15_RATING.reviewCount} avis.
                </p>
                <div className="mt-8 grid md:grid-cols-2 gap-6 text-left">
                  <article className="p-6 rounded-xl bg-offwhite/50 border border-light/80 shadow-sm">
                    <div className="flex text-amber-400 text-sm mb-3">★★★★★</div>
                    <p className="text-graywarm italic text-sm md:text-base leading-relaxed">
                      "Consultation au cabinet de Paris 15, rue Letellier. Hilary est très professionnelle, à l'écoute et efficace. Mes douleurs cervicales ont disparu dès la 2e séance. Je recommande vivement."
                    </p>
                    <p className="mt-4 font-semibold text-primary text-sm">— Claire M. (Ostéopathie, Paris 15)</p>
                  </article>
                  <article className="p-6 rounded-xl bg-offwhite/50 border border-light/80 shadow-sm">
                    <div className="flex text-amber-400 text-sm mb-3">★★★★★</div>
                    <p className="text-graywarm italic text-sm md:text-base leading-relaxed">
                      "J'ai consulté pour ma fille nourrisson (reflux et plagiocéphalie). Hilary est formidable avec les bébés, très douce et rassurante. Le cabinet du 15e est calme et bien situé près du métro."
                    </p>
                    <p className="mt-4 font-semibold text-primary text-sm">— Amandine R. (Ostéo nourrisson, Paris 15)</p>
                  </article>
                </div>
                <div className="mt-8">
                  <Link href="/temoignages" className="inline-block text-secondary font-medium underline underline-offset-4 hover:text-primary transition">
                    Lire tous les avis
                  </Link>
                </div>
              </section>
            </SlideUp>

            {/* ===== TARIFS ===== */}
            <SlideUp>
              <section id="tarifs" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Tarifs du cabinet de Paris 15</h2>
                <ul className="mt-8 max-w-2xl mx-auto divide-y divide-light">
                  {TARIFS_OSTEO.map((t) => (
                    <li key={t.label} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-graywarm text-base">{t.label}</span>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">{t.price}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-graywarm text-center max-w-2xl mx-auto">
                  Une facture est remise après chaque consultation d'ostéopathie : de nombreuses mutuelles en
                  remboursent une partie, selon votre contrat. Le drainage Renata França est une prestation de
                  bien-être, non remboursée.
                </p>
                <div className="mt-6 flex flex-wrap justify-center items-center gap-4">
                  <button
                    type="button"
                    className="trigger-booking-modal bg-doctolib text-white px-7 py-3 rounded-full font-semibold shadow-md hover:bg-doctolib-dark transition"
                  >
                    Réserver en ligne
                  </button>
                  <Link href="/tarifs" className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    Voir tous les tarifs →
                  </Link>
                  <Link href="/drainage/paris15" className="text-sm text-secondary font-semibold underline underline-offset-4 hover:text-primary">
                    Drainage Renata França à Paris 15 →
                  </Link>
                </div>
              </section>
            </SlideUp>

            {/* ===== POURQUOI CONSULTER ===== */}
            <SlideUp>
              <section id="pourquoi" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Pourquoi consulter à Paris 15 ?</h2>
                <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto mt-12 items-center">
                  <ul className="space-y-4 text-graywarm text-base md:text-lg">
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Cabinet moderne, lumineux et récemment rénové</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Adultes, nourrissons, femmes enceintes &amp; sportifs</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Situé dans un quartier vivant, accessible et sécurisé</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Atmosphère calme favorisant la détente</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Prise en charge personnalisée &amp; centrée sur votre histoire</li>
                  </ul>
                  <div className="relative w-full h-[260px] md:h-[300px] rounded-lg overflow-hidden shadow-xl">
                    <Image
                      src="/cabinet-paris15/cabinet-paris15-2.webp"
                      alt="Salle du cabinet d'ostéopathie Paris 15 – lumineux et apaisant"
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ===== ADRESSE & ACCÈS ===== */}
            <SlideUp>
              <section id="acces" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">Adresse, accès et horaires</h2>
                <div className="mt-8 grid md:grid-cols-2 gap-8 max-w-4xl mx-auto text-graywarm">
                  <div>
                    <p className="text-base md:text-lg">
                      <IconMapPin className="w-5 h-5 text-primary inline-block align-text-bottom mr-1" />
                      <strong>28 Rue Letellier, 75015 Paris</strong>
                    </p>
                    <ul className="mt-4 space-y-2 text-sm md:text-base">
                      <li><strong className="text-primary">Métro Commerce</strong> (ligne 8) : environ 3 minutes à pied</li>
                      <li><strong className="text-primary">Métro La Motte-Picquet – Grenelle</strong> (lignes 6, 8 et 10)</li>
                      <li><strong className="text-primary">Métro Émile Zola</strong> (ligne 10)</li>
                      <li>Accès facilité pour les poussettes</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-primary">Horaires du cabinet</p>
                    <ul className="mt-3 space-y-1 text-sm md:text-base">
                      {HOURS_DISPLAY_PARIS15.map((h) => (
                        <li key={h.day} className="flex justify-between gap-4 border-b border-light/60 py-1">
                          <span>{h.day}</span>
                          <span className={h.hours === "Fermé" ? "text-graywarm/70" : "text-primary font-medium"}>{h.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-10 rounded-lg overflow-hidden shadow-xl">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.402089969294!2d2.2935342!3d48.8474188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e6701a1b3b4a3b%3A0x0000000000000000!2s28%20Rue%20Letellier%2C%2075015%20Paris!5e0!3m2!1sfr!2sfr!4v1700000000000!5m2!1sfr!2sfr"
                    className="w-full h-80 border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Localisation cabinet ostéopathie Paris 15 – 28 rue Letellier"
                  />
                </div>
              </section>
            </SlideUp>

            {/* ===== FAQ ===== */}
            <SlideUp>
              <section id="faq" className={CARD}>
                <h2 className="text-3xl font-semibold text-primary text-center">
                  Questions fréquentes – Ostéopathe Paris 15
                </h2>
                <div className="mt-10 space-y-6">
                  {FAQ_PARIS15.map(({ q, a }) => (
                    <details key={q} className="bg-offwhite/80 border rounded-xl p-4 shadow-sm">
                      <summary className="font-semibold text-primary cursor-pointer">{q}</summary>
                      <p className="mt-2 text-graywarm text-sm md:text-base">{a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </SlideUp>

            {/* ===== CTA FINALE ===== */}
            <FadeIn>
              <section className="bg-offwhite border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
                <h2 className="text-3xl font-semibold text-primary">Prendre rendez-vous à Paris 15</h2>
                <p className="mt-3 text-graywarm">
                  Réservation en ligne sur Doctolib, 24h/24. Consultations le {OPEN_DAYS_PARIS15_FR}.
                </p>
                <button
                  type="button"
                  className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
                >
                  Réserver sur Doctolib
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
