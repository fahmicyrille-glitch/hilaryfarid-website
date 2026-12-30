// tailwind.config.js
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // === Palette 2026 ===
        brun: "#3B2C22",           // Titres, fonds sombres
        offwhite: "#FFFBF7",       // Fond de page
        texte: "#54483F",          // Texte courant
        discret: "#6B5D52",        // Texte secondaire
        lien: "#6E4E34",           // Liens, contours de boutons
        accent: "#9A6A3F",         // Chiffres des étapes, chevrons
        dore: "#E3BE93",           // Doré sur fond sombre
        sable: "#F5EBDF",          // Fond drainage
        "sable-filet": "#DCC7B1",
        bleu: "#E9EFF1",           // Fond ostéopathie
        "bleu-filet": "#C3D1D6",
        doctolib: "#0372AE",       // Boutons de rendez-vous uniquement
        "doctolib-dark": "#025E91",

        // === Anciens noms, réglés sur la nouvelle palette ===
        // Encore utilisés par les pages /en et /visio : à retirer avec la version anglaise.
        primary: "#3B2C22",
        "primary-soft": "#6B5D52",
        secondary: "#6E4E34",
        light: "#F5EBDF",
        graywarm: "#54483F",
        cream: "#F5EBDF",
        "cream-border": "#DCC7B1",
        ink: "#3B2C22",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        titres: ["var(--font-titres)", "Georgia", "serif"],
      },

      // === ANIMATIONS GLOBALES ===
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        fadeInUp: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        fadeUp: "fadeUp 0.6s ease-out",
        "fade-in": "fadeIn 0.2s ease-out forwards",
        "fade-in-up": "fadeInUp 0.3s ease-out forwards",
      },
    },
  },
  plugins: [],
};
