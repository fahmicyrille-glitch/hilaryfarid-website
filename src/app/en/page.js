import Image from "next/image";
import Link from "next/link";
import StatsBand from "@/components/StatsBand";
import {
  BookButton, Cta, GiftLink, Hero, InfoRows, JsonLd, LinkRows, P, Petit, RatingLine, Reviews, Section,
  Surtitre, TextLink, WRAP, euros,
} from "@/components/ui";
import { CLINICS, clinicSchema, RENATA_OFFICIAL_URL } from "@/config/siteConfig";
import { hreflangForEn } from "@/config/i18n";
import { nb } from "@/lib/typo";
import { REVIEWS_HOME } from "@/data/googleReviews";

export const metadata = {
  title: "Osteopath D.O. in Sèvres & Paris 15 — English Spoken",
  description:
    "Hilary Farid, Osteopath D.O. near Paris (Sèvres & Paris 15). Gentle osteopathy for adults, infants, pregnant women and athletes. English spoken. Renata França lymphatic drainage.",
  alternates: hreflangForEn("/en"),
};

const P15 = CLINICS.paris15.prices;

// Bleu doux pour l'ostéopathie, sable pour le drainage
const SOINS = [
  { titre: "Osteopathy", prix: `from ${euros(P15.child, "en")}`, texte: "A gentle, personalised approach to relieve joint and muscle pain, and digestive or stress-related issues. Adults, infants, pregnant women and athletes welcome.", lien: "Discover osteopathy", href: "/en/osteopathie", fond: "bg-bleu", photo: "/osteopathie/man.webp", alt: "Neck pain relieved by osteopathy", cadrage: "object-[50%_40%]" },
  { titre: "Renata França Drainage", prix: `from ${euros(P15.drainage, "en")}`, texte: "An invigorating, dynamic manual massage with immediate results. Ideal for water retention, lighter legs, a flatter stomach and a metabolism boost.", lien: "Learn about Renata França drainage", href: "/en/drainage", fond: "bg-sable", photo: "/drainage/carousel/drainage-jambes.webp", alt: "Renata França drainage session on the legs – Hilary Farid's clinic", cadrage: "object-[40%_40%]" },
];

const BESOINS = [
  ["Osteopath for babies", null, "/en/osteopathie/nourrisson"],
  ["Pregnancy and after birth", null, "/en/osteopathie/femme-enceinte"],
  ["Sports osteopathy", null, "/en/osteopathie/sport"],
  ["Flat head in infants", null, "/en/osteopathie/plagiocephalie"],
  ["Tongue-tie and lip-tie", null, "/en/osteopathie/freins-restrictifs"],
];

const CABINETS = [
  {
    titre: "Sèvres Clinic", ville: "Sèvres – 92310", adresse: "104 Grande Rue, 92310 Sèvres, France", voir: "View this location", href: "/en/sevres", carte: CLINICS.sevres.mapsUrl,
    photos: [["/cabinet-sevres/cabinet-sevres-1.webp", "Consultation room at the Sèvres osteopathy clinic – Hilary Farid"], ["/cabinet-sevres/cabinet-sevres-2.webp", "Treatment table at the Sèvres osteopathy clinic"], ["/cabinet-sevres/cabinet-sevres-3.webp", "Waiting room at the Sèvres clinic"]],
  },
  {
    titre: "Paris 15 Clinic", ville: "Paris 15 – 75015", adresse: "28 Rue Letellier, 75015 Paris, France", voir: "View this location", href: "/en/paris15", carte: CLINICS.paris15.mapsUrl,
    photos: [["/cabinet-paris15/cabinet-paris15-1.webp", "Consultation room at the Paris 15 osteopathy clinic – Hilary Farid"], ["/cabinet-paris15/cabinet-paris15-2.webp", "Treatment table at the Paris 15 osteopathy clinic"], ["/cabinet-paris15/cabinet-paris15-3.webp", "Waiting room at the Paris 15 clinic"]],
  },
];

const SCHEMAS = [
  {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": "https://www.hilaryfarid-osteopathe.fr/en#webpage",
    url: "https://www.hilaryfarid-osteopathe.fr/en",
    inLanguage: "en",
    name: "Hilary Farid – Osteopath D.O. in Sèvres & Paris 15",
    description:
      "Osteopathy for adults, infants, pregnant women and athletes. Renata França lymphatic drainage. Two locations: Sèvres & Paris 15. English spoken.",
    mainEntity: {
      "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid",
    },
  },
  clinicSchema("sevres", { withRating: true }),
  clinicSchema("paris15", { withRating: true }),
];

export default function HomeEn() {
  return (
    <>
      <JsonLd data={SCHEMAS} />
      <Hero
        photo="/hilary-cabinet.webp"
        alt="Hilary Farid, osteopath and Renata França practitioner in Sèvres and Paris 15"
        cadre="h-[330px] object-[50%_24%]"
        titre="Osteopath D.O. in Sèvres (92) & Paris 15"
        pied="IDO Paris Graduate · Certified Renata França · English Spoken"
      >
        <p className="-mt-2 text-[19px] font-semibold leading-snug text-brun lg:text-[22px]">Gentle Osteopathy & Renata França Drainage</p>
        <P>Hilary Farid welcomes you in Sèvres (92) and Paris 15, near Paris, for comprehensive care — English spoken throughout your visit: relieve your pain with osteopathy, and regain lightness and vitality with the Renata França method.</P>
        <RatingLine lang="en" />
        <BookButton>Book an Appointment</BookButton>
        <div className="flex flex-wrap gap-x-7">
          <TextLink href="/en/drainage">Renata França Drainage</TextLink>
          <TextLink href={RENATA_OFFICIAL_URL}>Certified Renata França Practitioner</TextLink>
        </div>
      </Hero>

      <div className="mx-auto grid max-w-[1120px] md:grid-cols-2 md:gap-6 md:px-8 lg:gap-8 xl:px-0">
        {SOINS.map((s) => (
          <section key={s.href} className={`relative flex flex-col overflow-hidden md:rounded-2xl ${s.fond}`}>
            <div className="relative h-[230px] w-full lg:h-[300px]">
              <Image src={s.photo} alt={s.alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 50vw, 100vw" className={`object-cover ${s.cadrage}`} />
            </div>
            <div className="flex flex-1 flex-col gap-3 px-5 pb-[34px] pt-[26px] lg:gap-4 lg:p-10">
              <h3 className="!font-titres !text-[28px] !font-normal !leading-[1.15] lg:!text-[34px]">{s.titre}</h3>
              <p className="text-[16px] font-semibold text-brun">{nb(s.prix)}</p>
              <p className="text-[16px] leading-[1.55] lg:text-[17px]">{nb(s.texte)}</p>
              <Link href={s.href} className="mt-auto inline-flex min-h-[44px] items-center self-start text-[16px] font-semibold text-lien underline underline-offset-4 after:absolute after:inset-0 hover:text-brun">
                {s.lien}
              </Link>
            </div>
          </section>
        ))}
      </div>

      <div className="md:pt-6 lg:pt-8">
        <div className={WRAP}>
          <div className="flex flex-col gap-2 border-t border-sable-filet py-6 md:flex-row md:items-center md:justify-between md:gap-10 md:border-t-0">
            <p className="max-w-[60ch] text-[16px] leading-[1.55] lg:text-[17px]">Give a drainage session — a single session or a course of 5, as a gift card sent by email.</p>
            <GiftLink href="/en/carte-cadeau" placement="bloc_accueil">Give a drainage session</GiftLink>
          </div>
        </div>
      </div>

      <section className="bg-sable py-10 lg:py-14">
        <div className={WRAP}><StatsBand lang="en" /></div>
      </section>

      <Section titre="When should you see an osteopath?" sous={<P>Osteopathy helps relieve a wide range of functional issues — after an awkward movement, during pregnancy, intense training, or when stress builds up.</P>}>
        <InfoRows
          colonnes
          lignes={[
            ["Pain & Posture", "Back, neck and shoulder pain, sciatica, stiffness, recurring tension, migraines…"],
            ["Infants & Children", "Plagiocephaly, colic, reflux, sleep issues, unexplained crying…"],
            ["Pregnancy & Post-partum", "Lower back pain, pelvic preparation, sciatica, breathing comfort…"],
            ["Digestion & Stress", "Digestive issues, bloating, anxiety, restless sleep, fatigue…"],
          ]}
        />
        <TextLink href="/en/osteopathie">See everything osteopathy can help with</TextLink>
      </Section>

      <Section ton="bleu" split titre="Consultations by need">
        <LinkRows liens={BESOINS} filet="bleu" />
      </Section>

      <Reviews avis={REVIEWS_HOME} premiers={["Léa I.", "Laures", "Taraina F."]} lang="en">
        <BookButton>Book an Appointment</BookButton>
      </Reviews>

      <Section titre="Our Practice Locations" sous={<P>Osteopathy and Renata França drainage sessions in Sèvres and Paris 15.</P>}>
        <div className="grid gap-10 md:grid-cols-2 md:gap-8">
          {CABINETS.map((c) => (
            <div key={c.titre} className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-2">
                {c.photos.map(([src, alt], i) => (
                  <div key={src} className={`relative overflow-hidden rounded-[12px] ${i ? "h-[120px] lg:h-[180px]" : "col-span-2 h-[220px] lg:h-[320px]"}`}>
                    <Image src={src} alt={alt} fill sizes="(min-width: 1184px) 544px, (min-width: 768px) 46vw, 92vw" className="object-cover object-[50%_60%]" />
                  </div>
                ))}
              </div>
              <div className="flex flex-col pt-1">
                <Surtitre>{c.ville}</Surtitre>
                <h3 className="!font-titres !text-[24px] !font-normal lg:!text-[28px]">{c.titre}</h3>
                <p className="text-[16px]">{c.adresse}</p>
                <p className="flex flex-wrap gap-x-7">
                  <TextLink href={c.href}>{c.voir}</TextLink>
                  <TextLink href={c.carte}>Google Maps</TextLink>
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Cta titre="Ready to take care of yourself?" texte="A first session is a great way to assess your needs — whether for pain relief or Renata França drainage." bouton="Book an Appointment">
        <Petit>Online via Doctolib or by phone — whichever suits you best.</Petit>
      </Cta>
    </>
  );
}
