import Image from "next/image";
import Link from "next/link";
import { FadeIn, SlideUp } from "@/components/MotionWrapper";
import BackToTop from "@/components/BackToTop";
import SevresNav from "@/components/SevresNav";
import { IconCheck, IconMapPin } from "@/components/icons/UiIcons";
import ClinicReviews from "@/components/ClinicReviews";
import { CLINICS, SEVRES_RATING, OPEN_DAYS_SEVRES_FR, HOURS_DISPLAY_SEVRES, clinicSchema, ratingFr } from "@/config/siteConfig";
import { hreflangFor } from "@/config/i18n";

export const metadata = {
  alternates: hreflangFor("/sevres"),
};

const P = CLINICS.sevres.prices;

// Une seule source pour la FAQ affichée et le schéma FAQPage (toujours identiques)
const FAQ_SEVRES = [
  {
    q: "Quels types de patients sont accueillis au cabinet de Sèvres ?",
    a: "Le cabinet accueille les adultes, les nourrissons, les femmes enceintes, les sportifs et les seniors pour des douleurs musculo-squelettiques, des troubles fonctionnels ou un suivi de prévention.",
  },
  {
    q: "Comment accéder au cabinet en transports en commun ?",
    a: "Le cabinet se trouve au 104 Grande Rue, 92310 Sèvres, à 1 min à pied de l'arrêt « Square de la Forge » (bus 426) et à 3 min de l'arrêt « Place Gabriel Péri » (bus 171). Les gares de Sèvres Rive Gauche (Transilien N) et de Sèvres – Ville-d'Avray (Transilien L et U) sont à environ 12 et 14 min à pied. Depuis le métro Pont de Sèvres (ligne 9) ou le tramway T2 (Musée de Sèvres), comptez environ 7 min de trajet en bus 426 ou 171.",
  },
  {
    q: "Puis-je venir avec une poussette ou mon nourrisson ?",
    a: "Oui, le cabinet est parfaitement adapté à l'accueil des nourrissons et des parents avec poussette.",
  },
  {
    q: "Combien coûte une consultation à Sèvres ?",
    a: `La consultation adulte est à ${P.adult} €, nourrisson et enfant jusqu'à 12 ans à ${P.child} €, dimanche et jours fériés à ${P.sunday} €, et l'offre post-accouchement maman + bébé à ${P.postnatal} €. Une facture est remise pour votre mutuelle.`,
  },
  {
    q: "Comment prendre rendez-vous au cabinet d'ostéopathie de Sèvres ?",
    a: `Les rendez-vous se prennent via Doctolib ou par téléphone. Le cabinet de Sèvres est ouvert le ${OPEN_DAYS_SEVRES_FR}.`,
  },
  {
    q: "Proposez-vous le drainage Renata França à Sèvres ?",
    a: `Oui, à ${P.drainage} € la séance corps entier. Le drainage Renata França est une technique manuelle spécifique, différente du drainage lymphatique médical remboursé par la Sécurité sociale.`,
  },
];

const SERVICES = [
  {
    title: "Bébés et jeunes enfants",
    links: [["/osteopathie/nourrisson", "Ostéopathe pour bébé"], ["/osteopathie/plagiocephalie", "Tête plate"], ["/osteopathie/freins-restrictifs", "Freins restrictifs"]],
    text: "Bébé tourne toujours la tête du même côté, tète difficilement ou semble tendu ? Les gestes sont très doux et vous restez à ses côtés. Pensez à apporter son carnet de santé.",
  },
  {
    title: "Grossesse et après l'accouchement",
    links: [["/osteopathie/femme-enceinte", "Ostéopathie et grossesse"]],
    text: "Dos, bassin, respiration : la consultation s'adapte au stade de votre grossesse et aux semaines qui suivent la naissance. Une offre maman + bébé permet de venir à deux.",
  },
  {
    title: "Adultes et seniors",
    links: [["/osteopathie", "Tous les motifs de consultation"]],
    text: "Mal de dos, nuque raide, sciatique, tensions après une longue journée assise : le bilan sert à comprendre d'où vient la gêne avant de choisir les techniques.",
  },
  {
    title: "Sportifs",
    links: [["/osteopathie/sport", "Ostéopathie du sport"]],
    text: "Course à pied, vélo, natation ou sport en salle : un accompagnement avant une échéance, pendant une reprise ou quand une gêne revient à l'effort.",
  },
  {
    title: "Drainage Renata França",
    links: [["/drainage/sevres", "Drainage Renata França à Sèvres"]],
    text: `La méthode brésilienne, pratiquée sur l'ensemble du corps, pour une sensation de légèreté. La séance est à ${P.drainage} € au cabinet de la Grande Rue. C'est une pratique de bien-être, distincte de l'ostéopathie.`,
  },
];

const ETAPES = [
  ["Votre demande", "On commence par parler de ce qui vous amène, de vos antécédents et de vos habitudes. Vos comptes rendus d'examens récents sont utiles si vous en avez."],
  ["L'examen", "Observation, tests de mobilité et palpation permettent de situer les tensions et de vérifier que l'ostéopathie est adaptée à votre situation."],
  ["Les soins", "Les techniques sont choisies avec vous, selon votre âge et votre confort. Dites-le à tout moment si un geste vous gêne."],
  ["La suite", "Vous repartez avec des conseils à appliquer chez vous. Un autre rendez-vous n'est proposé que s'il est utile."],
];

const TARIFS = [
  ["Consultation adulte", P.adult],
  ["Nourrisson et enfant (jusqu'à 12 ans)", P.child],
  ["Offre post-accouchement maman + bébé", P.postnatal],
  ["Dimanche et jours fériés", P.sunday],
  ["Drainage Renata França, corps entier", P.drainage],
  ["Cure de 5 drainages Renata França", P.drainageCourse],
];

const SEVRES_SCHEMAS = [
  clinicSchema("sevres", {
    withRating: true,
    extra: {
      description:
        "Cabinet d'ostéopathie d'Hilary Farid à Sèvres. Consultations pour adultes, nourrissons, femmes enceintes, sportifs et seniors.",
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

export default function SevresPage() {
  return (
    <main>
      {/* JSON-LD inline — dans le HTML initial */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SEVRES_SCHEMAS) }}
      />

      {/* ================= HERO ================= */}
      <section className="relative h-[65vh] w-full overflow-hidden">
        <Image
          src="/cabinet-sevres/hilary-sevres.webp"
          alt="Cabinet d'ostéopathie à Sèvres – Hilary Farid, 104 Grande Rue"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center px-6">
          <div>{/* hero hors .reveal : visible dès le premier rendu (LCP) */}
            <h1 className="text-4xl md:text-5xl font-semibold text-offwhite drop-shadow-lg">
              Ostéopathe à Sèvres (92310) – 104 Grande Rue
            </h1>
            <p className="mt-4 text-offwhite text-lg md:text-xl max-w-2xl mx-auto">
              Un espace moderne, calme et lumineux pensé pour votre bien-être.
            </p>
            <div className="mt-6 mb-8 flex flex-col items-center justify-center gap-1">
              <div className="flex text-amber-400 text-xl tracking-widest drop-shadow-md">★★★★★</div>
              <span className="text-offwhite/90 text-sm font-medium tracking-wide">
                {ratingFr(SEVRES_RATING.ratingValue)}/5 sur Google ({SEVRES_RATING.reviewCount} avis)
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

      {/* ================= WRAPPER : SOMMAIRE + CONTENU ================= */}
      <section className="bg-offwhite py-12 px-4 md:px-6">
        <div className="max-w-6xl mx-auto flex gap-10">
          <SevresNav>
            {/* ======= SERVICES ======= */}
            <SlideUp>
              <section id="specialites" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Pour qui et pour quoi consulter à Sèvres ?</h2>
                <p className="mt-4 text-graywarm text-base md:text-lg text-center max-w-3xl mx-auto">
                  Au milieu de la Grande Rue, le cabinet reçoit les habitants de Sèvres et des villes voisines, comme Meudon, Chaville ou Boulogne-Billancourt.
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

            {/* ======= LE CABINET + GALERIE ======= */}
            <SlideUp>
              <section id="cabinet" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Un cadre apaisant pour des soins de qualité</h2>
                <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6 mb-10 text-center max-w-3xl mx-auto">
                  Le cabinet d'ostéopathie de Sèvres a été conçu pour offrir un lieu
                  <strong> lumineux, chaleureux et propice au relâchement.</strong> Chaque détail a été pensé pour vous accueillir dans les meilleures conditions.
                </p>
                <div className="grid md:grid-cols-3 gap-4 md:gap-6">
                  {[
                    { file: "cabinet-sevres-1.webp", label: "Salle de consultation du cabinet d'ostéopathie à Sèvres – Hilary Farid" },
                    { file: "cabinet-sevres-2.webp", label: "Table de soin ostéopathie au cabinet de Sèvres – Hilary Farid" },
                    { file: "cabinet-sevres-3.webp", label: "Salle d'attente du cabinet d'ostéopathie Sèvres – 104 Grande Rue" },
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

            {/* ======= VOTRE OSTEOPATHE ======= */}
            <SlideUp>
              <section id="osteopathe" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-semibold text-primary">Votre ostéopathe – Hilary Farid</h2>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-6">
                      Ostéopathe DO diplômée, je vous accueille au cabinet de Sèvres dans une approche globale, douce et personnalisée.
                      Mon objectif est de comprendre l'origine de vos douleurs pour agir de manière durable, tout en respectant votre histoire et votre corps.
                    </p>
                    <p className="text-graywarm text-base md:text-lg leading-relaxed mt-4">
                      Formée aux techniques structurelles, viscérales, crâniennes et tissulaires, j'accompagne également les femmes enceintes, les nourrissons ainsi que les sportifs dans leur récupération physique.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="relative w-full max-w-sm h-[450px] rounded-xl shadow-xl overflow-hidden">
                      <Image
                        src="/hilary.webp"
                        alt="Hilary Farid, ostéopathe D.O. au cabinet de Sèvres"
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
                <h2 className="text-3xl font-semibold text-primary text-center">Le déroulé de votre consultation à Sèvres</h2>
                <ol className="mt-8 grid md:grid-cols-2 gap-6">
                  {ETAPES.map(([title, text], i) => (
                    <li key={title} className="flex gap-4 rounded-xl bg-offwhite/60 border border-light/80 p-5">
                      <span className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold text-sm flex items-center justify-center shrink-0">{i + 1}</span>
                      <div>
                        <p className="font-semibold text-primary">{title}</p>
                        <p className="text-sm md:text-base text-graywarm mt-1 leading-relaxed">{text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 text-sm text-graywarm text-center max-w-3xl mx-auto">L'ostéopathie ne remplace pas un avis médical. En cas de fièvre, de symptôme inhabituel ou de douleur intense, consultez d'abord votre médecin.</p>
              </section>
            </SlideUp>

            {/* ======= AVIS PATIENTS ======= */}
            <SlideUp>
              <section id="avis" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <ClinicReviews cabinet="sevres" lang="fr" />
              </section>
            </SlideUp>

            {/* ======= TARIFS ======= */}
            <SlideUp>
              <section id="tarifs" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Tarifs du cabinet de Sèvres</h2>
                <ul className="mt-8 max-w-2xl mx-auto divide-y divide-light">
                  {TARIFS.map(([label, price]) => (
                    <li key={label} className="flex items-center justify-between gap-4 py-3">
                      <span className="text-graywarm text-base">{label}</span>
                      <span className="text-primary font-bold text-lg whitespace-nowrap">{price} €</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm text-graywarm text-center max-w-2xl mx-auto">Une facture est remise après chaque consultation d'ostéopathie : selon votre contrat, votre mutuelle peut en prendre une partie en charge. Le drainage Renata França n'est pas remboursé.</p>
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
                </div>
              </section>
            </SlideUp>

            {/* ======= POURQUOI CONSULTER ======= */}
            <SlideUp>
              <section id="pourquoi" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Pourquoi consulter à Sèvres ?</h2>
                <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto mt-12 items-center">
                  <ul className="space-y-4 text-graywarm text-base md:text-lg">
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Cabinet lumineux, moderne et apaisant</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Soins adaptés aux adultes, nourrissons &amp; femmes enceintes</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Situé en plein cœur de la Grande Rue de Sèvres</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Matériel professionnel et salle de soin premium</li>
                    <li className="flex items-start gap-2"><IconCheck className="w-5 h-5 text-secondary shrink-0 mt-1" />Accueil chaleureux, écoute et accompagnement personnalisé</li>
                  </ul>
                  <div className="relative w-full h-[260px] md:h-[300px] rounded-lg overflow-hidden shadow-xl">
                    <Image
                      src="/cabinet-sevres/cabinet-sevres-2.webp"
                      alt="Salle de soin du cabinet d'ostéopathie à Sèvres – Grande Rue"
                      fill
                      loading="lazy"
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </section>
            </SlideUp>

            {/* ======= ADRESSE & ACCES ======= */}
            <SlideUp>
              <section id="acces" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">Adresse, accès et horaires</h2>
                <p className="text-center text-graywarm mt-4 text-base md:text-lg">
                  <IconMapPin className="w-5 h-5 text-primary inline-block align-text-bottom mr-1" /><strong>104 Grande Rue, 92310 Sèvres</strong>
                  <br />
                  À 1 min à pied du bus 426 (Square de la Forge) et à 3 min du bus 171 (Place Gabriel Péri).
                </p>
                <div className="mt-8 max-w-md mx-auto text-graywarm">
                  <h3 className="font-semibold text-primary text-center">Horaires du cabinet</h3>
                  <ul className="mt-3 space-y-1 text-sm md:text-base">
                    {HOURS_DISPLAY_SEVRES.map((h) => (
                      <li key={h.day} className="flex justify-between gap-4 border-b border-light/60 py-1">
                        <span>{h.day}</span>
                        <span className={h.hours === "Fermé" ? "text-graywarm" : "text-primary font-medium"}>{h.hours}</span>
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
                    title="Localisation cabinet ostéopathie Sèvres – 104 Grande Rue"
                  />
                </div>
              </section>
            </SlideUp>

            {/* ======= FAQ ======= */}
            <SlideUp>
              <section id="faq" className="bg-white rounded-2xl shadow-sm border border-light/70 p-6 md:p-8">
                <h2 className="text-3xl font-semibold text-primary text-center">FAQ – Cabinet d'ostéopathie à Sèvres</h2>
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

            {/* ======= CTA FINALE ======= */}
            <FadeIn>
              <section className="bg-offwhite border border-light rounded-2xl shadow-sm p-8 md:p-10 text-center">
                <h2 className="text-3xl font-semibold text-primary">Prendre rendez-vous à Sèvres</h2>
                <p className="mt-3 text-graywarm">Consultations le {OPEN_DAYS_SEVRES_FR}.</p>
                <button
                  type="button"
                  className="trigger-booking-modal mt-6 inline-block bg-doctolib text-white font-bold px-10 py-4 rounded-full hover:bg-doctolib-dark transition shadow-md"
                >
                  Réserver sur Doctolib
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
