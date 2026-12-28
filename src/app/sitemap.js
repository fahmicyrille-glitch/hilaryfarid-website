// src/app/sitemap.js
// lastModified = date réelle de la dernière modification de la page (historique git).
// À mettre à jour seulement quand le contenu de la page change.
export default function sitemap() {
  const baseUrl = "https://www.hilaryfarid-osteopathe.fr";

  return [
    {
      url: `${baseUrl}/`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/osteopathie`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/drainage`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/sevres`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/paris15`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/temoignages`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/tarifs`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/a-propos`,
      lastModified: "2026-07-18",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: "2026-12-28",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/osteopathie/nourrisson`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/osteopathie/femme-enceinte`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/osteopathie/sport`,
      lastModified: "2026-08-31",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/drainage/bienfaits`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/drainage/paris15`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/drainage/sevres`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/carte-cadeau`,
      lastModified: "2026-12-08",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/osteopathie/freins-restrictifs`,
      lastModified: "2026-08-31",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/osteopathie/plagiocephalie`,
      lastModified: "2026-08-31",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/freins-restrictifs-nourrisson`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/plagiocephalie-nourrisson-osteopathe`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/drainage-renata-franca-methode`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/coliques-nourrisson-osteopathie`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/osteopathie-femme-enceinte-grossesse`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    // ===== English pages (full site) =====
    {
      url: `${baseUrl}/en`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 1.0,
    },
    {
      url: `${baseUrl}/en/osteopathie`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/drainage`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/en/sevres`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/paris15`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/temoignages`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.6,
    },
    {
      url: `${baseUrl}/en/tarifs`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/a-propos`,
      lastModified: "2026-07-18",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/en/contact`,
      lastModified: "2026-12-28",
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${baseUrl}/en/osteopathie/nourrisson`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/osteopathie/femme-enceinte`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/osteopathie/sport`,
      lastModified: "2026-08-05",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/drainage/bienfaits`,
      lastModified: "2026-12-07",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/drainage/paris15`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/drainage/sevres`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/carte-cadeau`,
      lastModified: "2026-12-08",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/osteopathie/freins-restrictifs`,
      lastModified: "2026-07-18",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/osteopathie/plagiocephalie`,
      lastModified: "2026-07-18",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/en/blog`,
      lastModified: "2026-12-08",
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/blog/freins-restrictifs-nourrisson`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/blog/plagiocephalie-nourrisson-osteopathe`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/blog/drainage-renata-franca-methode`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/blog/coliques-nourrisson-osteopathie`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/en/blog/osteopathie-femme-enceinte-grossesse`,
      lastModified: "2026-12-28",
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];
}
