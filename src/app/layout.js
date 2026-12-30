// ============================================================
// FICHIER : src/app/layout.js
// ============================================================

import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import StickyBar from "@/components/StickyBar";
import Script from "next/script";
import localFont from "next/font/local";
import { clinicSchema } from "@/config/siteConfig";

// Deux familles Inter : seule la graisse 400 est préchargée (texte du haut de page) ;
// les graisses 500 et 600 passent par --font-inter-fort (voir globals.css).
const titres = localFont({
  src: "../fonts/dm-serif-display-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-titres",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const inter = localFont({
  src: "../fonts/inter-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-inter",
  display: "swap",
});
const interFort = localFont({
  src: [
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/inter-latin-600-normal.woff2", weight: "600" },
  ],
  variable: "--font-inter-fort",
  display: "swap",
  preload: false,
});

// Aperçus Vercel et local : ni GTM, ni GA4, ni Google Ads, pour ne pas fausser les chiffres.
// window.dataLayer continue de recevoir les événements.
const HORS_LIGNE = "/(\\.vercel\\.app|^localhost|^127\\.0\\.0\\.1)$/.test(location.hostname)";

export const metadata = {
  metadataBase: new URL("https://www.hilaryfarid-osteopathe.fr"),
  title: {
    default: "Hilary Farid – Ostéopathe DO à Sèvres & Paris 15",
    template: "%s | Hilary Farid",
  },
  description:
    "Hilary Farid, ostéopathe D.O. à Sèvres et Paris 15. Approche douce pour adultes, nourrissons, femmes enceintes et sportifs. Drainage Renata França.",
  alternates: {
    canonical: "https://www.hilaryfarid-osteopathe.fr",
  },
  icons: { icon: "/favicon.ico" },
  openGraph: {
    title: "Hilary Farid – Ostéopathe DO à Sèvres & Paris 15",
    description:
      "Consultations d'ostéopathie douce et drainage Renata França à Sèvres & Paris 15.",
    url: "https://www.hilaryfarid-osteopathe.fr",
    siteName: "Hilary Farid – Ostéopathe DO",
    locale: "fr_FR",
    type: "website",
    images: [
      {
        url: "/og-image.webp",
        width: 1200,
        height: 630,
        alt: "Hilary Farid Ostéopathe Sèvres Paris 15",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

// ── Données schema (constantes hors du composant pour perf) ──

const SCHEMA_PERSON = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid",
  name: "Hilary Farid",
  givenName: "Hilary",
  familyName: "Farid",
  jobTitle: "Ostéopathe D.O.",
  description:
    "Ostéopathe D.O. spécialisée en périnatalité (nourrissons, femmes enceintes) et drainage Renata França, à Sèvres (92310) et Paris 15 (75015).",
  image: "https://www.hilaryfarid-osteopathe.fr/hilary.webp",
  url: "https://www.hilaryfarid-osteopathe.fr",
  telephone: "+33672014539",
  email: "hilaryfarid.osteopathe@gmail.com",
  identifier: { "@type": "PropertyValue", name: "RPPS", value: "10010276623" },
  knowsAbout: [
    "Ostéopathie", "Périnatalité", "Ostéopathie nourrisson",
    "Drainage Renata França", "Drainage lymphatique méthode Renata França",
    "Freins restrictifs", "Ostéopathie femme enceinte", "Post-partum",
  ],
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Institut Dauphine d'Ostéopathie (IDO Paris)", url: "https://www.ido-paris.fr" },
    { "@type": "EducationalOrganization", name: "Centre YGY – Catherine Rybus" },
    { "@type": "EducationalOrganization", name: "CFPCO" },
    { "@type": "EducationalOrganization", name: "SPA Renata França" },
  ],
  hasOccupation: {
    "@type": "Occupation",
    name: "Ostéopathe",
    occupationalCategory: "2269",
    skills: "Ostéopathie, Drainage Renata França, Périnatalité",
  },
  worksFor: [
    { "@id": "https://www.hilaryfarid-osteopathe.fr/#cabinet-sevres" },
    { "@id": "https://www.hilaryfarid-osteopathe.fr/#cabinet-paris15" },
  ],
  sameAs: [
    "https://www.doctolib.fr/osteopathe/sevres/hilary-farid",
    "https://www.doctolib.fr/osteopathe/paris/hilary-farid",
    "https://share.google/vyqDUNKOo1q0HmayO",
    "https://share.google/fQuSNhyJKa5uEN5gK",
    "https://sparenatafranca.com/fr/trouver-votre-th%C3%A9rapeute/hilary",
  ],
};

const SCHEMA_CABINET_SEVRES = clinicSchema("sevres", {
  extra: {
    alternateName: "Cabinet d'ostéopathie Sèvres – Hilary Farid",
    employee: { "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: [
      { "@type": "City", name: "Sèvres" },
      { "@type": "City", name: "Meudon" },
      { "@type": "City", name: "Chaville" },
      { "@type": "City", name: "Vanves" },
      { "@type": "City", name: "Boulogne-Billancourt" },
      { "@type": "City", name: "Issy-les-Moulineaux" },
    ],
    availableService: [
      { "@type": "MedicalTherapy", name: "Ostéopathie" },
      { "@type": "MedicalTherapy", name: "Ostéopathie nourrisson" },
      { "@type": "MedicalTherapy", name: "Ostéopathie femme enceinte" },
      { "@type": "MedicalTherapy", name: "Drainage Renata França" },
    ],
  },
});

const SCHEMA_CABINET_PARIS15 = clinicSchema("paris15", {
  extra: {
    alternateName: "Cabinet d'ostéopathie Paris 15 – Hilary Farid",
    employee: { "@id": "https://www.hilaryfarid-osteopathe.fr/#hilary-farid" },
    areaServed: [
      { "@type": "City", name: "Paris 15ème arrondissement" },
      { "@type": "AdministrativeArea", name: "Grenelle" },
      { "@type": "AdministrativeArea", name: "Beaugrenelle" },
      { "@type": "AdministrativeArea", name: "Commerce" },
      { "@type": "AdministrativeArea", name: "Javel" },
      { "@type": "AdministrativeArea", name: "Convention" },
      { "@type": "City", name: "Issy-les-Moulineaux" },
    ],
    availableService: [
      { "@type": "MedicalTherapy", name: "Ostéopathie" },
      { "@type": "MedicalTherapy", name: "Ostéopathie nourrisson" },
      { "@type": "MedicalTherapy", name: "Ostéopathie femme enceinte" },
      { "@type": "MedicalTherapy", name: "Drainage Renata França" },
    ],
  },
});

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${titres.variable} ${inter.variable} ${interFort.variable}`}>
      <head>
        {/* Le preload de l'image hero est géré par next/image (priority) —
            un <link rel="preload"> manuel provoquerait un double téléchargement */}

        {/* ── JSON-LD inline (dans le HTML initial, lisible par Google dès le crawl) ──
            3 entités : Person + 2x         MedicalBusiness/LocalBusiness          */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_PERSON) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_CABINET_SEVRES) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_CABINET_PARIS15) }}
        />

        <Script id="gtm-head" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];
            if(!${HORS_LIGNE})(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;
            f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-MN4339H9');`}
        </Script>
      </head>

      <body className="bg-offwhite text-texte antialiased">
        {/* Sans JS, les sections .reveal doivent rester visibles */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important;filter:none !important;}`}</style>
        </noscript>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MN4339H9"
            height="0" width="0" style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        {/* GA4 + Google Ads */}
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer=window.dataLayer||[];
            function gtag(){dataLayer.push(arguments);}
            if(!${HORS_LIGNE}){
              var s=document.createElement('script');s.async=true;
              s.src='https://www.googletagmanager.com/gtag/js?id=G-BWDXGTQJKT';
              document.head.appendChild(s);
              gtag('js',new Date());
              gtag('config','G-BWDXGTQJKT');
              gtag('config','AW-18051131439');
            }`}
        </Script>

        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <StickyBar />
        <BookingModal />

        {/* Chatbase — réactivé le 2026-08-05 après la pause du 27/07 (crédits épuisés). */}
        <Script id="chatbase-chatbot" strategy="lazyOnload">
          {`(function(){if(!window.chatbase||window.chatbase("getState")!=="initialized"){window.chatbase=(...arguments)=>{if(!window.chatbase.q){window.chatbase.q=[]}window.chatbase.q.push(arguments)};window.chatbase=new Proxy(window.chatbase,{get(target,prop){if(prop==="q"){return target.q}return(...args)=>target(prop,...args)}})}const inject=function(){const s=document.createElement("script");s.src="https://www.chatbase.co/embed.min.js";s.id="4nLAVyx6WTo4JJTaR2ODQ";s.domain="www.chatbase.co";document.body.appendChild(s)};const defer=function(){if(typeof requestIdleCallback!=="undefined"){requestIdleCallback(inject,{timeout:4000})}else{setTimeout(inject,4000)}};if(document.readyState==="complete"){defer()}else{window.addEventListener("load",defer)}})();`}
        </Script>
      </body>
    </html>
  );
}
