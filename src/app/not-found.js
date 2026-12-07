// src/app/not-found.js
// Page 404 : jamais indexée et sans canonical (le layout racine en déclare une vers "/",
// qu'il faut neutraliser ici).
import Link from "next/link";

export const metadata = {
  title: { absolute: "Page introuvable | Hilary Farid" },
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return (
    <main className="bg-offwhite min-h-[60vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center">
        <p className="text-sm uppercase tracking-[0.25em] text-secondary">Erreur 404</p>
        <h1 className="mt-3 text-3xl md:text-4xl font-semibold text-primary">Page introuvable</h1>
        <p className="mt-4 text-graywarm">
          Cette page n&apos;existe pas ou a été déplacée. / This page does not exist or has moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="bg-primary text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition">
            Retour à l&apos;accueil
          </Link>
          <Link href="/en" className="text-secondary font-semibold underline underline-offset-4 hover:text-primary self-center">
            English version
          </Link>
        </div>
      </div>
    </main>
  );
}
