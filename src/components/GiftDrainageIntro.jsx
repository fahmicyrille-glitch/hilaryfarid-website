// src/components/GiftDrainageIntro.jsx — Server Component
// Section « Le drainage Renata França, c'est quoi ? » des pages carte cadeau,
// pour les personnes qui découvrent la méthode. Textes repris des pages drainage
// (DrainageCityPage.jsx : method1, method2, trainingText en version courte, priceNote).
// Soin de bien-être esthétique : aucune promesse médicale.
import Link from "next/link";
import { FadeInNoShift } from "@/components/MotionWrapper";
import { IconDroplets, IconClock, IconHeartHands } from "@/components/icons/UiIcons";

const T = {
  fr: {
    title: "Le drainage Renata França, c'est quoi ?",
    p1: (
      <>
        Le drainage <strong>Renata França</strong> est une technique manuelle brésilienne, précise et
        rythmée, qui travaille l'ensemble du corps : <strong>jambes, ventre, bras et dos</strong>. Son
        objectif est une sensation de légèreté et de confort.
      </>
    ),
    p2: "Concrètement : une séance dure 90 minutes, dont 60 minutes de drainage corps entier. Hilary Farid pratique uniquement cette méthode, avec son regard d'ostéopathe D.O. : la pression et les manœuvres sont adaptées à votre morphologie et à votre sensibilité.",
    p3: "Hilary a suivi la formation originale créée par Renata França, thérapeute brésilienne. Seules les personnes ayant suivi cette formation ont le droit d'utiliser ce nom : c'est la garantie d'une formation à la méthode d'origine.",
    note: "Le drainage Renata França est une prestation de bien-être, non remboursée par la Sécurité sociale ni par la mutuelle.",
    points: ["Corps entier", "90 minutes", "Sur-mesure"],
    more: "En savoir plus sur le drainage →",
    moreHref: "/drainage",
  },
  en: {
    title: "What is Renata França drainage?",
    p1: (
      <>
        <strong>Renata França</strong> drainage is a precise, rhythmic Brazilian manual technique that
        works on the whole body: <strong>legs, abdomen, arms and back</strong>. Its aim is a feeling of
        lightness and comfort.
      </>
    ),
    p2: "In practice: a session lasts 90 minutes, including 60 minutes of whole-body drainage. Hilary Farid practises only this method, with an Osteopath D.O.'s eye: pressure and movements are adapted to your body and your sensitivity.",
    p3: "Hilary completed the original training created by Renata França, a Brazilian therapist. Only people who have completed this training are entitled to use the Renata França name: it attests to training in the original method.",
    note: "Renata França drainage is a wellbeing service and is not reimbursed by French Social Security or mutuelles.",
    points: ["Whole body", "90 minutes", "Tailored to you"],
    more: "Learn more about drainage →",
    moreHref: "/en/drainage",
  },
};

const ICONS = [IconDroplets, IconClock, IconHeartHands];

export default function GiftDrainageIntro({ isEn = false }) {
  const t = isEn ? T.en : T.fr;
  return (
    <section id="drainage-renata-franca" className="py-16 px-6 bg-light">
      <FadeInNoShift>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-semibold text-primary text-center">{t.title}</h2>

          <ul className="mt-8 grid grid-cols-3 gap-3">
            {t.points.map((label, i) => {
              const Icon = ICONS[i];
              return (
                <li
                  key={label}
                  className="flex flex-col sm:flex-row items-center justify-center gap-2 bg-white rounded-2xl border border-light/70 px-3 py-3 shadow-sm text-center"
                >
                  <span className="w-9 h-9 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-semibold text-primary">{label}</span>
                </li>
              );
            })}
          </ul>

          <div className="mt-8 space-y-4 text-base md:text-lg text-graywarm leading-relaxed">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
            <p>{t.p3}</p>
          </div>

          <p className="mt-6 text-sm text-graywarm/90 italic">{t.note}</p>

          <p className="mt-4 text-sm">
            <Link href={t.moreHref} className="underline underline-offset-4 text-secondary hover:text-primary">
              {t.more}
            </Link>
          </p>
        </div>
      </FadeInNoShift>
    </section>
  );
}
