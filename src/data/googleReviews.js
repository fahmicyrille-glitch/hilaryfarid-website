// src/data/googleReviews.js
// Avis Google 5 étoiles des deux cabinets, relevés sur les fiches le 28 décembre 2026.
// SOURCE UNIQUE des avis affichés sur le site (FR et EN).
// Textes EXACTS, fautes comprises : ne rien corriger, reformuler, compléter ni traduire.

const PARIS15 = [
  ["Lucie C.", "octobre 2026", `Une ostheo douce et patiente avec les nourisson . Je recommande fortement !`],
  ["Léa I.", "septembre 2026", `J’ai été voir Hilary pour des douleurs au cou et au dos, je la remercie pour tout ce qu’elle a fait pour me soulager et la recommande les yeux fermés`],
  ["Majda F.", "septembre 2026", `Soignante à l'écoute, très compétente et très douce. Madame Farid a pu me soulager et est de très bon conseils. Je recommande fortement`],
  ["Geroux", "août 2026", `Accueil agréable et professionnel. Problème réglé rapidement, sans brusquerie.`],
  ["Raphaël N.", "août 2026", `Merci à Hilary Farid pour cette séance, beaucoup de soin et de douceur !`],
  ["Mayer A.", "avril 2026", `Je recommande Mme Farid, elle est à l’écoute et prend le temps d’expliquer simplement la consultation et prodigue des précieux conseils.`],
  ["Minas T.", "avril 2026", `Mme. Farid fait toujours preuve de pédagogie grâce de bonne explication et des exercices à faire chez soi pour soulager mes douleurs au cou. Je recommande vraiment 👍`],
  ["Saroufim M.", "avril 2026", `Madame Farid est la seule qui a réussi à soulager mes douleurs de cette manière. Je me rends une fois par mois dans son cabinet pour mon dos, j’en ressors toujours sans la moindre douleur, mais aussi avec des conseils, notamment sur des exercices à effectuer chez soi. Je la recommande vivement à tous ceux qui ne trouvent pas un bon praticien.`],
  ["Anastasia S.", "avril 2026", `Madame Farid est une praticienne particulièrement attentive, à laquelle je fais régulièrement appel pour soulager mes douleurs. Elle prodigue également des conseils très pertinents et efficaces, qui contribuent à un mieux-être au quotidien.`],
  ["Pierre E.", "août 2024", `Je fais régulièrement appel aux services de Mme Farid pour soulager mes douleurs au dos. Elle fait toujours preuve de pédagogie, d’écoute et de patience et prodigue des soins avec attention, professionalisme et surtout avec au bout du compte un soulagement réel de la douleur. Le petit plus ce sont tous les conseils qu’elle vous donne pour votre quotidien (posture, exercices simples de relaxation, etc.) pour prévenir plutôt que guérir. En cas d’urgence, elle se montre très conciliante pour me propose un créneau au plus tôt.`],
  ["Carine D.", "juillet 2024", `Professionnelle, à l’écoute, et sympathique. Je recommande.`],
];

const SEVRES = [
  ["Fred G.", "décembre 2026", `Mme Farid est très professionnelle, à l écoute et elle donne de très bons conseils.`],
  ["Emmanuel S.", "juin 2026", `Excellente ostéopathe que je recommande sans réserve. Très consciencieuse et attentive, elle prend le temps de comprendre les problématiques rencontrées et adapte parfaitement sa prise en charge. J'ai particulièrement apprécié la qualité de ses conseils concernant les gestes du quotidien, les postures à adopter et les habitudes à corriger pour limiter les douleurs et améliorer le confort au quotidien. Ses explications sont claires, pédagogiques et permettent de mieux comprendre son corps. Une professionnelle sérieuse, à l'écoute et impliquée dans le suivi de ses patients. Chaque consultation est réalisée avec beaucoup de soin et de bienveillance. Une adresse de confiance pour toute personne recherchant un accompagnement efficace et durable`],
  ["Mimi Z.", "avril 2026", `Praticienne super gentil, à l'écoute, surtout compétente et qui sait bien soulagé nos douleurs 😊`],
  ["Laures", "janvier 2026", `Un grand merci à Mme Farid pour avoir soulagé mes douleurs de dos. Toujours ponctuelle et professionnelle, elle sait tout de suite repérer les zones sensibles. Je recommande.`],
  ["Karime C.", "novembre 2025", `Excelente! Toujours à l'écoute des patients et toujours de la bienveillance dans sa pratique.`],
  ["Saroufim M.", "avril 2025", `Madame Hilary Farid est extrêmement professionnelle et douce, je la recommande vivement, très à l’écoute et attentive à mes diverses douleurs.`],
  ["Taraina F.", "mars 2025", `Merci beaucoup pour ce moment. Madame FARID est au petit soin et mérite les 5 étoiles. Enceinte, j'ai pris RDV pour soulager mes douleurs au dos. Lors de la séance, j'étais tellement détendue et ça m'a fait beaucoup de bien. Merci Madame FARID. Je vous recommande fortement.`],
  ["Alain S.", "juin 2024", `Première visite chez Hilary Farid. Et certainement pas la dernière. Très bonne impression. Je recommande.`],
  ["Ines B.", "juin 2024", `Ma première séance s’est très bien déroulée avec Hilary. Elle a été très douce et prend bien le temps de tout nous expliquer.`],
  ["Bigot P.", "octobre 2023", `Très bonne praticienne, à l'écoute de ses patients.`],
  ["Justine F.", "septembre 2023", `Ostéo très performante, elle est à l'écoute et donne de bons conseils pour le quotidien. J'étais enceinte et j'avais mal au dos avec les changements physiques, Mme Farid a réussie à bien ciblée les zones d'inconfort et à soulager mes douleurs. Elle a même trouvé des zones de douleur que je ne savais même pas 🙈 Je recommande à 100%!`],
  ["Théo G.", "janvier 2023", `Praticienne très gentile et attentionnée. Manipule avec délicatesse. C'est mon deuxième passage et je suis toujours aussi content, je recommande !`],
  ["Christophe V.", "décembre 2022", `Très professionnelle. Prend le temps d'expliquer ce qui est fait et comment travailler les muscles.`],
  ["Mayer A.", "novembre 2022", `Très bonne praticienne je recommande. A l’écoute et rassurante.`],
  ["Elisa P.", "avril 2022", `Madame FARID est très compétente, agréable et à l'écoute de son patient. Elle prend le temps de donner des explications. Je recommande vivement Madame FARID.`],
];

const toReviews = (rows, cabinet) =>
  rows.map(([author, date, text], i) => ({ id: `${cabinet}-${i + 1}`, cabinet, author, date, text }));

export const REVIEWS_PARIS15 = toReviews(PARIS15, "paris15");
export const REVIEWS_SEVRES = toReviews(SEVRES, "sevres");
export const GOOGLE_REVIEWS = [...REVIEWS_PARIS15, ...REVIEWS_SEVRES];

// Accueil : avis courts et récents des deux cabinets, en alternance.
const HOME_IDS = ["paris15-1", "sevres-1", "paris15-2", "sevres-3", "paris15-3", "sevres-4", "paris15-5", "sevres-7"];
export const REVIEWS_HOME = HOME_IDS.map((id) => GOOGLE_REVIEWS.find((r) => r.id === id));

const MONTHS_EN = {
  janvier: "January", février: "February", mars: "March", avril: "April", mai: "May", juin: "June",
  juillet: "July", août: "August", septembre: "September", octobre: "October", novembre: "November", décembre: "December",
};

/** "avril 2026" -> "April 2026" (seule la date est traduite, jamais le texte de l'avis). */
export const reviewDateEn = (date) => date.replace(/^\S+/, (m) => MONTHS_EN[m] || m);
