// src/data/articles.js
// Blog articles — contenu statique, ajout direct dans ce fichier

export const articles = [
  {
    slug: "freins-restrictifs-nourrisson",
    titreCourt: "Freins restrictifs chez le nourrisson",
    photo: { src: "/osteopathie/nour.webp", alt: "Nourrisson allongé sur le ventre", cadrage: "object-center" },
    resume: "Comment l'ostéopathie prépare et accompagne votre bébé avant et après la section.",
    title: "Freins restrictifs chez le nourrisson : rôle de l'ostéopathie",
    description:
      "Frein de langue, frein de lèvre : comment l'ostéopathie aide votre bébé avant et après la frénectomie. Allaitement difficile, succion, clics.",
    excerpt:
      "Les freins restrictifs (langue, lèvre, joue) peuvent rendre l'allaitement douloureux et perturber la succion. Découvrez comment l'ostéopathie prépare et accompagne votre bébé avant et après la section.",
    image: "/osteopathie/nour.webp",
    date: "2026-06-07",
    category: "Nourrisson",
    categoryColor: "blue",
    readTime: "7 min",
    sections: [
      {
        type: "intro",
        text: "Les freins restrictifs sont des freins muqueux trop courts ou trop épais qui limitent la mobilité de la langue, de la lèvre supérieure ou des joues. Longtemps sous-diagnostiqués, ils sont aujourd'hui reconnus comme une cause fréquente de difficultés d'allaitement et de troubles de la succion chez le nourrisson.",
      },
      {
        type: "h2",
        text: "Qu'est-ce qu'un frein restrictif ?",
      },
      {
        type: "p",
        text: "Un frein est un repli de muqueuse qui relie deux structures. Chez le nourrisson, on distingue principalement :",
      },
      {
        type: "ul",
        items: [
          "Le frein lingual (sous la langue) : le plus connu. Quand il est court ou épais, il limite l'élévation et l'extension de la langue — on parle d'ankyloglossie.",
          "Le frein labial supérieur (entre la lèvre et la gencive) : peut gêner la prise du sein ou du biberon.",
          "Les freins de joue (buccaux) : plus rares, ils peuvent aussi contraindre la mobilité buccale.",
        ],
      },
      {
        type: "p",
        text: "Ces freins existent sur un spectre : certains sont très apparents, d'autres sont sous-muqueux (invisibles à l'œil nu mais palpables). Un frein n'est \"restrictif\" que lorsqu'il génère une dysfonction fonctionnelle — la forme seule ne suffit pas au diagnostic.",
      },
      {
        type: "h2",
        text: "Signes qui doivent alerter",
      },
      {
        type: "p",
        text: "Les signes chez le nourrisson varient selon le degré de restriction :",
      },
      {
        type: "ul",
        items: [
          "Difficultés à maintenir une prise correcte au sein ou au biberon",
          "Clics ou bruits lors de la tétée (air ingéré par mauvais joint labial)",
          "Tétées très longues et/ou très fréquentes, bébé jamais rassasié",
          "Prise de poids insuffisante",
          "Irritabilité, pleurs pendant ou après les tétées",
          "Régurgitations et/ou coliques (air ingéré en excès)",
          "Tension de la mâchoire, bouche peu ouverte au moment de téter",
        ],
      },
      {
        type: "callout",
        icon: "🤱",
        title: "Du côté de la maman",
        text: "Les freins restrictifs ne se répercutent pas que sur le bébé. Une mauvaise prise du sein peut provoquer des douleurs maternelles intenses, des crevasses, une mauvaise stimulation de la lactation et un sentiment d'échec. Si vous souffrez à chaque tétée, c'est un signal à ne pas ignorer.",
      },
      {
        type: "h2",
        text: "Quel est le rôle de l'ostéopathie ?",
      },
      {
        type: "p",
        text: "L'ostéopathie n'est pas le traitement du frein lui-même — c'est le domaine du chirurgien (pédiatre, ORL, chirurgien oral) qui réalisera la frénectomie (section du frein) au laser ou aux ciseaux. L'ostéopathie intervient de façon complémentaire, avant ET après ce geste.",
      },
      {
        type: "h2",
        text: "Avant la frénectomie : préparer les tissus",
      },
      {
        type: "ul",
        items: [
          "Libérer les tensions cervicales et crâniennes associées, souvent présentes depuis la naissance",
          "Améliorer la mobilité de l'os hyoïde et des structures de la base du crâne, impliqués dans la mécanique de succion",
          "Réduire les compensations posturales (rotation de tête préférentielle, tension SCM)",
          "Préparer le bébé à une rééducation plus efficace après le geste",
        ],
      },
      {
        type: "h2",
        text: "Après la frénectomie : optimiser la récupération",
      },
      {
        type: "p",
        text: "Après la section, le tissu cicatriciel peut créer de nouvelles tensions et réduire les bénéfices du geste si rien n'est fait. L'ostéopathie :",
      },
      {
        type: "ul",
        items: [
          "Accompagne l'évolution cicatricielle pour éviter les rétractations",
          "Libère les tensions musculaires et fasciales de la région buccale, cervicale et crânienne",
          "Aide à la réintégration neurologique d'une nouvelle mobilité linguale",
          "Travaille en tandem avec les exercices de mobilisation buccale prescrits par le praticien",
        ],
      },
      {
        type: "callout",
        icon: "🔗",
        title: "Un accompagnement en réseau",
        text: "La prise en charge optimale des freins restrictifs est pluridisciplinaire : ostéopathe, consultante en lactation (IBCLC), praticien réalisant la frénectomie (pédiatre ORL ou chirurgien oral formé), et parfois orthophoniste. Hilary travaille en lien étroit avec ces professionnels.",
      },
      {
        type: "h2",
        text: "Freins restrictifs et autres symptômes associés",
      },
      {
        type: "p",
        text: "Un frein restrictif non traité ou diagnostiqué tardivement peut être lié à d'autres tableaux cliniques :",
      },
      {
        type: "ul",
        items: [
          "Coliques et gaz : l'air ingéré par mauvais joint labial distend l'intestin",
          "Reflux : la pression négative exercée par une succion inefficace favorise les remontées",
          "Plagiocéphalie : les tensions cervicales compensatoires favorisent une préférence posturale",
          "Troubles de l'endormissement : inconfort persistant, bébé difficile à calmer",
        ],
      },
      {
        type: "h2",
        text: "La formation spécifique d'Hilary",
      },
      {
        type: "p",
        text: "Hilary Farid a suivi une formation spécialisée au Centre YGY (Catherine Rybus, Paris) — référence nationale pour la prise en charge ostéopathique périnatale et pédiatrique. Cette formation inclut spécifiquement l'évaluation et le traitement des dysfonctions liées aux freins restrictifs, aux troubles de la succion et à la mécanique buccale du nourrisson.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Mon bébé a un frein de langue — dois-je d'abord voir un chirurgien ou un ostéopathe ?",
            a: "Les deux approches sont complémentaires et peuvent démarrer en parallèle. L'idéal est de consulter l'ostéopathe dès que possible pour commencer à travailler sur les tensions, puis de planifier l'évaluation chirurgicale. Certains parents viennent après le diagnostic chirurgical pour préparer la section.",
          },
          {
            q: "Combien de séances faut-il pour les freins restrictifs ?",
            a: "En général, 2 à 4 séances sont proposées : une ou deux avant la frénectomie pour préparer les tissus, et une ou deux après pour accompagner la récupération. Ce protocole peut être adapté selon la sévérité du frein et la progression.",
          },
          {
            q: "L'ostéopathie peut-elle remplacer la frénectomie ?",
            a: "Non. L'ostéopathie ne raccourcit pas un frein. Elle optimise la mécanique corporelle autour de ce frein et améliore la récupération après sa section. Le geste chirurgical ou au laser reste nécessaire si le frein est fonctionnellement restrictif.",
          },
          {
            q: "Mon bébé a 3 mois — est-il trop tard pour agir ?",
            a: "Non. Même si un traitement précoce est toujours préférable, l'ostéopathie et la frénectomie restent efficaces jusqu'à 6-12 mois, voire au-delà. Les priorités évoluent (allaitement, introduction solides, phonation) mais la prise en charge reste pertinente.",
          },
          {
            q: "Peut-on s'en occuper si j'allaite au biberon ?",
            a: "Oui. Les difficultés liées aux freins restrictifs touchent aussi l'alimentation au biberon (fatigue pendant la tétée, prise d'air, reflux). La prise en charge est identique.",
          },
        ],
      },
    ],
  },

  {
    slug: "plagiocephalie-nourrisson-osteopathe",
    titreCourt: "Plagiocéphalie positionnelle",
    photo: { src: "/osteopathie/baby_1.webp", alt: "Soin d'ostéopathie sur la tête d'un nourrisson", cadrage: "object-center" },
    resume: "Elle touche près d'un nourrisson sur deux. L'intérêt d'une prise en charge précoce.",
    title: "Plagiocéphalie positionnelle : l'ostéopathie peut-elle aider votre bébé ?",
    description:
      "Tête plate du nourrisson : comprendre la plagiocéphalie positionnelle et le rôle précoce de l'ostéopathie. Avant 4 mois, résultats remarquables.",
    excerpt: "Elle touche près d'un nourrisson sur deux. L'intérêt d'une prise en charge précoce.",
    image: "/osteopathie/nour.webp",
    date: "2026-06-07",
    category: "Nourrisson",
    categoryColor: "blue",
    readTime: "6 min",
    sections: [
      {
        type: "intro",
        text: "La plagiocéphalie positionnelle est l'aplatissement du crâne d'un nourrisson lié à une position récurrente. Sa prévalence a fortement augmenté depuis la recommandation de faire dormir les bébés sur le dos (position dorsale pour prévenir la mort subite du nourrisson). C'est aujourd'hui l'une des premières raisons de consultation en ostéopathie pédiatrique.",
      },
      {
        type: "h2",
        text: "Plagiocéphalie positionnelle ou craniosynostose ?",
      },
      {
        type: "p",
        text: "Avant tout, il est important de distinguer deux situations très différentes :",
      },
      {
        type: "ul",
        items: [
          "La plagiocéphalie positionnelle (ou déformative) : bénigne, liée à la pression externe répétée sur un crâne encore malléable. C'est le cas le plus fréquent — traitable par ostéopathie, physiothérapie et positionnement adapté.",
          "La craniosynostose : fermeture prématurée d'une ou plusieurs sutures crâniennes. C'est une pathologie chirurgicale qui nécessite une prise en charge neurochirurgicale. L'ostéopathie N'EST PAS indiquée sans avis médical préalable.",
        ],
      },
      {
        type: "callout",
        icon: "⚕️",
        title: "Consultation médicale préalable recommandée",
        text: "Avant de consulter un ostéopathe pour une déformation crânienne, une évaluation pédiatrique est recommandée pour exclure une craniosynostose. Dans le doute, votre pédiatre ou médecin traitant peut vous orienter.",
      },
      {
        type: "h2",
        text: "Types de déformations crâniennes positionnelles",
      },
      {
        type: "ul",
        items: [
          "Plagiocéphalie : aplatissement asymétrique, souvent d'un côté (occipital gauche ou droit). L'oreille du côté aplati est souvent avancée vers l'avant, le front peut être légèrement proéminent du même côté.",
          "Brachycéphalie : aplatissement symétrique de l'arrière du crâne, tête large et courte.",
          "Scaphocéphalie positionnelle : tête longue et étroite (moins fréquente).",
        ],
      },
      {
        type: "h2",
        text: "Causes et facteurs de risque",
      },
      {
        type: "ul",
        items: [
          "Torticolis congénital ou fonctionnel : le bébé présente une rotation préférentielle de la tête, souvent liée à des tensions musculaires (muscle SCM) survenues pendant la grossesse ou l'accouchement",
          "Accouchement instrumental (forceps, ventouse) ou prolongé : compressions et tensions crâniennes à la naissance",
          "Présentation en siège ou transverse : asymétrie des contraintes in utero",
          "Position dorsal systématique sans diversification des appuis",
          "Prématurité : crâne plus malléable, alitement prolongé",
        ],
      },
      {
        type: "h2",
        text: "Signes à surveiller dès les premières semaines",
      },
      {
        type: "ul",
        items: [
          "Bébé qui tourne toujours la tête du même côté (même en dormant)",
          "Aplatissement visible d'un côté de l'arrière du crâne",
          "Asymétrie des oreilles (l'une plus avancée que l'autre)",
          "Légère proéminence frontale du côté aplati",
          "Tension visible au niveau du cou (muscles tendus d'un côté)",
        ],
      },
      {
        type: "h2",
        text: "Pourquoi le timing est crucial",
      },
      {
        type: "callout",
        icon: "⏰",
        title: "Avant 4 mois : agir vite",
        text: "Le crâne du nourrisson est composé d'os encore très malléables, séparés par des sutures souples. Entre 0 et 4 mois, la plasticité crânienne est maximale — c'est la fenêtre d'opportunité idéale pour l'ostéopathie. Après 6 mois, les os se rigidifient progressivement et la correction devient plus longue. Après 12-18 mois, un casque de remodelage peut être nécessaire dans les cas sévères.",
      },
      {
        type: "h2",
        text: "Ce que fait l'ostéopathe",
      },
      {
        type: "p",
        text: "La séance se passe entièrement sur la table, avec des techniques extrêmement douces — le bébé peut dormir ou être éveillé. L'ostéopathe :",
      },
      {
        type: "ul",
        items: [
          "Évalue les mobilités crâniennes et identifie les sutures les moins mobiles (occipitale, temporale, pariétale)",
          "Libère les tensions musculaires et ligamentaires cervicales, notamment le muscle SCM (sterno-cléido-mastoïdien) si torticolis associé",
          "Travaille sur la mobilité sacrale et le membre inférieur (connexions dure-mère crâne-sacrum)",
          "Donne des conseils de portage et de positionnement pour diversifier les appuis au quotidien",
        ],
      },
      {
        type: "h2",
        text: "Résultats et nombre de séances",
      },
      {
        type: "p",
        text: "Lorsque la prise en charge est précoce (avant 4 mois), 2 à 4 séances espacées de 3 à 4 semaines donnent généralement de très bons résultats. Les parents constatent souvent une amélioration de la rotation de tête dès la première séance. La correction visible du crâne suit progressivement sur plusieurs semaines.",
      },
      {
        type: "p",
        text: "Pour les cas diagnostiqués plus tardivement (4-8 mois), le suivi est un peu plus long (4 à 6 séances) mais les résultats restent souvent satisfaisants. Au-delà, un avis spécialisé peut être nécessaire.",
      },
      {
        type: "faq",
        items: [
          {
            q: "La plagiocéphalie peut-elle se corriger toute seule ?",
            a: "Les formes légères peuvent s'améliorer spontanément avec la diversification des positions. Pour les formes modérées à sévères, une prise en charge active (ostéopathie + positionnement) accélère et amplifie significativement la correction. Sans intervention, les déformations modérées peuvent persister et, dans les cas sévères, nécessiteront un casque.",
          },
          {
            q: "Faut-il choisir entre ostéopathie et kinésithérapie ?",
            a: "Ces deux approches sont complémentaires, pas concurrentes. La kinésithérapie est particulièrement indiquée s'il y a un vrai torticolis musculaire (rétraction du SCM). L'ostéopathie traite les tensions crâniennes, articulaires et myofasciales globales. Les deux peuvent être menées simultanément.",
          },
          {
            q: "Mon bébé a 6 mois et j'ai découvert la plagiocéphalie — trop tard ?",
            a: "Non. Même après 4 mois, l'ostéopathie reste utile pour améliorer la mobilité cervicale et crânienne. La correction spontanée est plus lente mais toujours possible. Il faut simplement adapter les attentes et peut-être envisager un bilan spécialisé si la déformation est marquée.",
          },
          {
            q: "Combien de séances pour une plagiocéphalie ?",
            a: "En moyenne, 3 à 5 séances pour les cas vus avant 4 mois. Un suivi de contrôle à 3 mois est souvent conseillé. Pour les cas plus tardifs ou sévères, le protocole est adapté individuellement.",
          },
          {
            q: "La plagiocéphalie a-t-elle des conséquences à long terme ?",
            a: "Les formes légères à modérées n'ont pas de retentissement neurologique démontré. Une déformation sévère non traitée peut en revanche avoir un impact sur le développement maxillo-facial, l'occlusion dentaire et, plus rarement, la vision. C'est une raison supplémentaire pour ne pas attendre.",
          },
        ],
      },
    ],
  },

  {
    slug: "drainage-renata-franca-methode",
    titreCourt: "Drainage Renata França",
    photo: { src: "/drainage/carousel/drainage-jambes.webp", alt: "Drainage des jambes", cadrage: "object-[40%_40%]" },
    resume: "Créée par la thérapeute brésilienne Renata França, cette méthode de massage drainant, c'est quoi exactement ?",
    title: "Drainage Lymphatique Renata França : Le Guide 2026",
    description:
      "Drainage lymphatique Renata França à Sèvres & Paris 15 : bienfaits, déroulement, tarifs et différence avec le drainage médical remboursé.",
    excerpt:
      "Créée par la thérapeute brésilienne Renata França, cette méthode de massage drainant révolutionne le bien-être des jambes lourdes, de la rétention d'eau et de la récupération. Mais c'est quoi exactement ?",
    image: "/drainage/drainage_ventre.webp",
    date: "2026-06-07",
    category: "Drainage",
    categoryColor: "teal",
    readTime: "5 min",
    sections: [
      {
        type: "intro",
        text: "Vous avez entendu parler du drainage Renata França et vous vous demandez ce que c'est vraiment ? Voici tout ce que vous devez savoir.",
      },
      {
        type: "h2",
        text: "Qui est Renata França ?",
      },
      {
        type: "p",
        text: "Renata França est une thérapeute brésilienne spécialisée en massage bien-être qui a développé sa propre technique de drainage lymphatique dans les années 2000. Son approche, distincte du drainage lymphatique médical traditionnel, s'est imposée comme une référence mondiale dans le domaine du bien-être et de l'esthétique médicale. On parle aujourd'hui de \"massage brésilien\" ou de \"drainage brésilien\" pour désigner sa méthode, qui porte aussi simplement son prénom : Renata. Elle forme aujourd'hui des praticiens dans de nombreux pays via le SPA Renata França.",
      },
      {
        type: "h2",
        text: "En quoi consiste la méthode ?",
      },
      {
        type: "p",
        text: "Le drainage Renata França est une technique de massage qui agit sur les vaisseaux lymphatiques superficiels par des pressions rythmées et séquencées. À la différence d'autres massages, il utilise une pression ferme et modulée — ni trop légère (inefficace), ni trop profonde (douloureux).",
      },
      {
        type: "ul",
        items: [
          "Des mouvements de pompage lents et rythmés sur les ganglions lymphatiques",
          "Des effleurages progressifs qui suivent le trajet naturel des vaisseaux lymphatiques",
          "Une séquence précise et codifiée, du proximal vers le distal",
          "Une séance totale de 90 minutes, dont 60 minutes de drainage effectif, pour un effet complet",
        ],
      },
      {
        type: "callout",
        icon: "⚠️",
        title: "Drainage Renata França ≠ Drainage médical kinésithérapeute",
        text: "Le drainage lymphatique médical est un acte paramédical pratiqué par des kinésithérapeutes sur prescription médicale, remboursé par la Sécurité Sociale pour des pathologies spécifiques (lymphœdème, insuffisance veineuse sévère). Le drainage Renata França est une prestation de bien-être non médicale et non remboursée. Ces deux pratiques sont complémentaires mais distinctes.",
      },
      {
        type: "h2",
        text: "Les bienfaits",
      },
      {
        type: "ul",
        items: [
          "Sensation de jambes plus légères",
          "Moins de gonflements et de rétention d'eau",
          "Action sur la cellulite aqueuse (aspect peau d'orange lié à la rétention)",
          "Amélioration de la circulation lymphatique générale",
          "Effet détox et stimulation du système immunitaire",
          "Relaxation profonde et réduction du stress",
          "Récupération post-effort pour les sportifs",
          "Soulagement des jambes lourdes pendant la grossesse",
          "Accompagnement du post-partum (réduction de l'œdème, reconstruction)",
        ],
      },
      {
        type: "h2",
        text: "Déroulement d'une séance",
      },
      {
        type: "p",
        text: "Une séance de drainage Renata França dure 90 minutes au total, dont 60 minutes de massage de drainage à proprement parler. Elle se déroule sur table de massage :",
      },
      {
        type: "ul",
        items: [
          "Bilan initial : échange sur vos objectifs, vos antécédents, les zones à traiter",
          "Massage complet des membres inférieurs (jambes, cuisses, fessiers)",
          "Travail sur l'abdomen et le dos selon les besoins",
          "Manœuvres finales de drainage global",
          "Conseils personnalisés (hydratation, fréquence)",
        ],
      },
      {
        type: "h2",
        text: "Pour qui est-ce adapté ?",
      },
      {
        type: "ul",
        items: [
          "Jambes lourdes et gonflées en fin de journée",
          "Rétention d'eau et œdèmes légers",
          "Grossesse (à partir du 2ème trimestre, avec l'accord du médecin)",
          "Post-partum (à partir de 15 jours après l'accouchement)",
          "Récupération sportive",
          "Période pré ou post-opératoire (liposuccion, chirurgie esthétique) — sur avis médical",
          "Toute personne souhaitant prendre soin de son corps",
        ],
      },
      {
        type: "h2",
        text: "Contre-indications",
      },
      {
        type: "ul",
        items: [
          "Thrombose veineuse profonde (phlébite) en phase active",
          "Infections locales ou générales en cours",
          "Cancer en cours de traitement (chimiothérapie, radiothérapie) — sans avis oncologique",
          "Grossesse au premier trimestre (prudence)",
          "Insuffisance cardiaque ou rénale sévère",
        ],
      },
      {
        type: "h2",
        text: "Combien de séances et quelle fréquence ?",
      },
      {
        type: "p",
        text: "La sensation de légèreté est souvent ressentie dès la première séance. Pour un effet plus durable, un cycle de 5 séances espacées d'une semaine est recommandé, puis un entretien mensuel.",
      },
      {
        type: "faq",
        items: [
          {
            q: "Est-ce que ça fait mal ?",
            a: "Non. La pression est ferme mais jamais douloureuse. La sensation est celle d'un massage profond et enveloppant. La plupart des patients s'endorment pendant la séance.",
          },
          {
            q: "Pourquoi une séance dure-t-elle 90 minutes au total ?",
            a: "La séance comprend 60 minutes de drainage effectif, entourées d'un bilan initial et de conseils personnalisés. Contrairement à d'autres massages, le protocole Renata França est séquencé et ne peut pas être raccourci sans perdre en efficacité. La lymphe circule lentement — il faut du temps pour activer tout le réseau superficiel. En dessous de 60 minutes de drainage, les résultats sont partiels.",
          },
          {
            q: "Peut-on faire du drainage Renata França pendant la grossesse ?",
            a: "Oui, à partir du 2ème trimestre et avec l'accord de votre médecin ou sage-femme. C'est même particulièrement indiqué pour soulager les jambes lourdes, les œdèmes des chevilles et améliorer le confort général. Hilary adapte les positions et les pressions.",
          },
          {
            q: "Pourquoi le faire chez un ostéopathe plutôt qu'en institut ?",
            a: "L'expertise ostéopathique d'Hilary lui permet d'aborder le drainage avec une connaissance approfondie de l'anatomie, du système fascial et des contre-indications médicales. Elle peut adapter la séance en fonction de votre état général et identifier d'éventuelles tensions qui bénéficieraient d'une approche ostéopathique complémentaire.",
          },
        ],
      },
    ],
  },

  {
    slug: "coliques-nourrisson-osteopathie",
    titreCourt: "Coliques du nourrisson",
    photo: { src: "/osteopathie/nour.webp", alt: "Nourrisson allongé sur le ventre", cadrage: "object-center" },
    resume: "Les coliques concernent 20 % des bébés. Pourquoi et comment les accompagner.",
    title: "Coliques du nourrisson : comment l'ostéopathie peut aider",
    description:
      "Pleurs inconsolables, ventre dur, jambes repliées : les coliques épuisent les parents. Causes, rôle de l'ostéopathe et quand consulter.",
    excerpt: "Les coliques concernent 20 % des bébés. Pourquoi et comment les accompagner.",
    image: "/osteopathie/nour.webp",
    date: "2026-06-07",
    category: "Nourrisson",
    categoryColor: "blue",
    readTime: "5 min",
    sections: [
      {
        type: "intro",
        text: "Votre bébé pleure inconsolablement en fin de journée, le ventre dur et les jambes ramenées ? Il souffre peut-être de coliques. Si cette situation vous épuise et vous inquiète, sachez que l'ostéopathie est l'une des approches complémentaires les mieux documentées pour soulager les coliques du nourrisson.",
      },
      {
        type: "h2",
        text: "Qu'est-ce que les coliques du nourrisson ?",
      },
      {
        type: "p",
        text: "Les coliques du nourrisson sont définies par la \"règle des 3\" de Wessel : pleurs intenses et inexpliqués durant plus de 3 heures par jour, plus de 3 jours par semaine, pendant plus de 3 semaines, chez un bébé par ailleurs en bonne santé.",
      },
      {
        type: "ul",
        items: [
          "Début typique : 2 à 3 semaines de vie",
          "Pic d'intensité : vers 6 semaines",
          "Résolution spontanée : généralement avant 3 à 4 mois",
          "Fréquence : environ 20 % des nourrissons",
        ],
      },
      {
        type: "callout",
        icon: "⚕️",
        title: "Diagnostic d'exclusion",
        text: "Avant de conclure à des coliques, une consultation pédiatrique est indispensable pour éliminer d'autres causes de pleurs : reflux gastro-œsophagien (RGO), allergie aux protéines de lait de vache (APLV), otite, hernie, invagination intestinale. L'ostéopathie intervient une fois ces causes médicales écartées.",
      },
      {
        type: "h2",
        text: "Les causes selon l'approche ostéopathique",
      },
      {
        type: "p",
        text: "L'ostéopathie considère les coliques dans leur dimension mécanique et neuro-végétative. Plusieurs facteurs peuvent être en jeu :",
      },
      {
        type: "ul",
        items: [
          "Tensions crâniennes liées à l'accouchement : un accouchement rapide, instrumental (forceps, ventouse) ou une présentation particulière peut laisser des compressions sur certains os du crâne, notamment l'os occipital où passent plusieurs nerfs importants pour la fonction digestive (nerf vague, nerf grand hypoglosse)",
          "Immaturité du système nerveux entérique : le \"deuxième cerveau\" intestinal est encore en cours de maturation et peut présenter des dysrythmies",
          "Tensions diaphragmatiques et viscérales : le diaphragme, très sollicité lors d'un accouchement laborieux, peut être en tension et comprimer les structures digestives sous-jacentes",
          "Ingestion d'air excessive : souvent liée à une mauvaise prise du sein ou un frein restrictif (voir article dédié)",
        ],
      },
      {
        type: "h2",
        text: "Ce que fait l'ostéopathe",
      },
      {
        type: "p",
        text: "La séance se passe dans la plus grande douceur — votre bébé peut rester habillé, être sur la table ou dans vos bras selon son humeur. L'ostéopathe :",
      },
      {
        type: "ul",
        items: [
          "Évalue la mobilité de chaque os crânien, recherche les zones de compression (particulièrement l'occiput et l'os temporal)",
          "Libère les tensions diaphragmatiques et viscérales par des pressions très douces sur l'abdomen",
          "Travaille sur la mobilité du sacrum et la connexion crânio-sacrée",
          "Vérifie la mobilité cervicale et l'absence de torticolis associé",
          "Évalue si un frein restrictif pourrait contribuer à l'ingestion d'air",
        ],
      },
      {
        type: "h2",
        text: "Dès quand consulter ?",
      },
      {
        type: "p",
        text: "L'ostéopathie peut être pratiquée dès les premiers jours de vie. Idéalement, une séance dans les 2 à 4 premières semaines est recommandée à titre préventif — même sans symptômes déclarés — pour les bébés nés après un accouchement long, instrumental ou difficile.",
      },
      {
        type: "p",
        text: "Pour les coliques déclarées, il est inutile d'attendre : consulter dès que les pleurs deviennent intenses et réguliers. Plus la prise en charge est précoce, plus les résultats sont rapides.",
      },
      {
        type: "h2",
        text: "Résultats attendus",
      },
      {
        type: "p",
        text: "La majorité des parents constatent une amélioration notable dans les 24 à 48 heures suivant la première séance. En général, 1 à 3 séances suffisent pour les coliques simples. Pour des cas plus complexes ou associés à un reflux ou des freins restrictifs, un suivi adapté est proposé.",
      },
      {
        type: "faq",
        items: [
          {
            q: "L'ostéopathie est-elle efficace contre les coliques ? C'est prouvé ?",
            a: "Plusieurs études cliniques (notamment Wiberg 1999, Miller 2012) montrent une réduction significative des pleurs liés aux coliques après ostéopathie ou manipulation douce. L'Académie Américaine de Pédiatrie reconnaît la manipulation ostéopathique comme une approche complémentaire d'intérêt. La recherche continue mais les données cliniques sont encourageantes.",
          },
          {
            q: "Les séances font-elles pleurer mon bébé ?",
            a: "Une séance bien conduite ne doit pas faire pleurer de douleur. Certains bébés pleurent de contrariété (être posé sur une table n'est pas leur activité préférée), mais les techniques utilisées sont indolores. Si bébé est très agité, l'ostéopathe s'adapte et peut faire la séance en portage.",
          },
          {
            q: "Mon bébé a 2 mois et a des coliques depuis la naissance — est-il trop tard ?",
            a: "Non. À 2 mois, on est encore dans la fenêtre d'efficacité optimale. De plus, même si les coliques se résorbent spontanément, une séance d'ostéopathie peut accélérer significativement ce processus et améliorer votre qualité de vie à tous les deux.",
          },
          {
            q: "Peut-on faire de l'ostéopathie en plus du traitement médical contre les coliques ?",
            a: "Tout à fait. L'ostéopathie est complémentaire aux traitements médicaux (inhibiteurs de pompe à protons pour le RGO, régime d'éviction pour l'APLV). Ce n'est pas l'un ou l'autre — les deux approches s'additionnent.",
          },
        ],
      },
    ],
  },
  {
    slug: "osteopathie-femme-enceinte-grossesse",
    titreCourt: "Ostéopathie pendant la grossesse",
    photo: { src: "/osteopathie/pregment.webp", alt: "Femme enceinte en consultation d'ostéopathie", cadrage: "object-center" },
    resume: "Un accompagnement à chaque trimestre, jusqu'à la récupération post-partum.",
    title: "Ostéopathie pendant la grossesse : bienfaits, sécurité et quand consulter",
    description:
      "Lombalgies, sciatique, reflux… L'ostéopathie soulage les inconforts de la grossesse et prépare à l'accouchement. Le guide trimestre par trimestre.",
    excerpt:
      "La grossesse transforme le corps en profondeur. L'ostéopathie accompagne ces changements à chaque trimestre : soulagement des douleurs, préparation à l'accouchement, récupération post-partum. Hilary Farid vous explique tout.",
    image: "/osteopathie/FE.webp",
    date: "2026-06-07",
    category: "Grossesse",
    categoryColor: "rose",
    readTime: "6 min",
    sections: [
      {
        type: "intro",
        text: "La grossesse est une période extraordinaire — et physiquement exigeante. En neuf mois, le corps s'adapte en permanence : centre de gravité qui se déplace, ligaments qui se relâchent sous l'effet de la relaxine, posture qui évolue semaine après semaine. L'ostéopathie accompagne ces transformations pour soulager les inconforts, prévenir les compensations douloureuses et préparer le corps à l'accouchement.",
      },
      {
        type: "h2",
        text: "Pourquoi consulter pendant la grossesse ?",
      },
      {
        type: "p",
        text: "Les douleurs pendant la grossesse sont fréquentes mais ne sont pas une fatalité. L'ostéopathie intervient sur les causes mécaniques de ces inconforts — tensions ligamentaires, blocages articulaires, compensations posturales — sans médicaments, en douceur et en toute sécurité.",
      },
      {
        type: "h2",
        text: "Les troubles traités à chaque trimestre",
      },
      {
        type: "h3",
        text: "1er trimestre (1–12 semaines)",
      },
      {
        type: "ul",
        items: [
          "Nausées et vomissements : libération des tensions diaphragmatiques et vagales",
          "Fatigue intense et tensions cervicales liées aux changements hormonaux",
          "Lombalgies débutantes : prise en charge préventive avant que les compensations s'installent",
          "Bilan ostéopathique de début de grossesse (recommandé à tous)",
        ],
      },
      {
        type: "h3",
        text: "2ème trimestre (13–26 semaines)",
      },
      {
        type: "ul",
        items: [
          "Lombalgies et douleurs dorsales : le ventre s'arrondit, le centre de gravité se déplace",
          "Sciatique gravidique : compression du nerf sciatique par les tensions des muscles fessiers et pelvi-trochantériens",
          "Pubalgies (douleurs du pubis) : déstabilisation de la symphyse pubienne sous l'effet de la relaxine",
          "Reflux gastro-œsophagien : le fond de l'utérus comprime progressivement l'estomac",
          "Crampes et fourmillements dans les jambes",
        ],
      },
      {
        type: "h3",
        text: "3ème trimestre (27–40 semaines)",
      },
      {
        type: "ul",
        items: [
          "Douleurs du bassin et du sacrum : préparation ligamentaire intense",
          "Sciatique et névralgies crurales",
          "Troubles du sommeil liés aux tensions musculo-squelettiques",
          "Préparation ostéopathique à l'accouchement : mobilité du bassin, assouplissement des ligaments sacro-iliaques et du périnée",
          "Présentation du siège : certaines techniques peuvent favoriser la rotation spontanée (en complément des autres approches)",
        ],
      },
      {
        type: "callout",
        icon: "⚕️",
        title: "Sécurité pendant la grossesse",
        text: "L'ostéopathie est sans danger pendant la grossesse lorsqu'elle est pratiquée par un ostéopathe formé à la périnatalité. Aucune manipulation à haute vélocité (thrust) n'est réalisée. Les techniques utilisées sont douces : mobilisations articulaires lentes, techniques myofasciales, travail viscéral adapté. Hilary est formée spécifiquement à l'ostéopathie périnatale (CFPCO).",
      },
      {
        type: "h2",
        text: "La préparation ostéopathique à l'accouchement",
      },
      {
        type: "p",
        text: "À partir du 8ème mois, une ou deux séances de préparation à l'accouchement sont particulièrement bénéfiques. L'objectif est de :",
      },
      {
        type: "ul",
        items: [
          "Optimiser la mobilité du bassin osseux (articulations sacro-iliaques, symphyse pubienne, sacrum) pour faciliter l'engagement et la descente du bébé",
          "Libérer les tensions des ligaments utéro-sacrés et ronds qui suspendent l'utérus",
          "Travailler sur la souplesse du périnée pour faciliter l'expulsion",
          "Préparer le diaphragme et les muscles abdominaux à l'effort de poussée",
          "Réduire le stress et améliorer la connexion au corps avant l'accouchement",
        ],
      },
      {
        type: "h2",
        text: "Et après l'accouchement ? Le post-partum",
      },
      {
        type: "p",
        text: "L'accouchement sollicite intensément le corps — qu'il soit vaginal ou par césarienne. Une séance de bilan post-partum est recommandée entre 6 et 8 semaines après la naissance (après l'accord du gynécologue ou de la sage-femme) :",
      },
      {
        type: "ul",
        items: [
          "Traitement des séquelles de l'accouchement : tensions du coccyx, cicatrice d'épisiotomie, lombalgies résiduelles",
          "Après une césarienne : libération de la cicatrice et des adhérences abdominales, tensions pelviennes",
          "Rééquilibrage du bassin et des articulations sacro-iliaques",
          "Amélioration du drainage pour réduire l'œdème résiduel (en complément du drainage Renata França)",
          "Accompagnement du retour de la mobilité abdominale et de la sangle périnéale",
        ],
      },
      {
        type: "callout",
        icon: "💧",
        title: "Drainage Renata França en complément",
        text: "Le drainage Renata França est un excellent complément à l'ostéopathie en post-partum : il réduit les œdèmes résiduels, améliore la circulation lymphatique et accompagne la récupération physique et émotionnelle. À partir de 15 jours après un accouchement vaginal, ou avec l'accord médical après césarienne.",
      },
      {
        type: "h2",
        text: "La formation spécifique de Hilary",
      },
      {
        type: "p",
        text: "Hilary Farid a suivi une formation spécialisée en ostéopathie périnatale au CFPCO (Centre de Formation en Périnatalité et Concept Ostéopathique), qui forme spécifiquement les ostéopathes à la prise en charge de la femme enceinte, du post-partum et du nourrisson. Cette formation inclut la préparation ostéopathique à l'accouchement et les techniques adaptées à chaque trimestre.",
      },
      {
        type: "h2",
        text: "Combien de séances pendant la grossesse ?",
      },
      {
        type: "p",
        text: "Il n'y a pas de protocole figé. En général, on recommande :",
      },
      {
        type: "ul",
        items: [
          "1 séance en début de grossesse (bilan et prévention)",
          "1 séance en milieu de grossesse si des inconforts apparaissent",
          "1 à 2 séances de préparation à l'accouchement au 8ème–9ème mois",
          "1 séance de bilan post-partum à 6–8 semaines après la naissance",
        ],
      },
      {
        type: "p",
        text: "En cas de douleurs importantes (sciatique sévère, pubalgies invalidantes), un suivi plus rapproché peut être mis en place.",
      },
      {
        type: "faq",
        items: [
          {
            q: "L'ostéopathie est-elle sans danger pendant le premier trimestre ?",
            a: "Oui, à condition que l'ostéopathe soit formé à la périnatalité et utilise des techniques adaptées. Au premier trimestre, les manipulations à haute vélocité sont évitées par précaution. Les techniques douces (myofasciales, fonctionnelles, viscérales) sont sans risque.",
          },
          {
            q: "Peut-on faire de l'ostéopathie si on a eu des fausses couches ?",
            a: "Oui, et cela peut même être recommandé pour préparer le corps à mener la grossesse à terme. Hilary adapte son approche à votre historique et à votre situation spécifique. Signalez toujours vos antécédents lors du bilan initial.",
          },
          {
            q: "L'ostéopathie peut-elle aider à retourner un bébé en siège ?",
            a: "L'ostéopathie peut libérer les tensions ligamentaires et musculaires du bassin qui restreignent la rotation spontanée du bébé. Elle favorise les conditions mécaniques optimales pour que le bébé se retourne — mais ne fait pas tourner le bébé elle-même. Elle est complémentaire à la version par manœuvre externe (VME) pratiquée par l'obstétricien.",
          },
          {
            q: "Ma sage-femme doit-elle être informée que je consulte un ostéopathe ?",
            a: "C'est fortement recommandé. Une bonne coordination entre votre ostéopathe, votre sage-femme et votre gynécologue garantit une prise en charge optimale et cohérente. Hilary peut aussi être amenée à vous orienter si elle détecte quelque chose nécessitant un avis médical.",
          },
          {
            q: "À partir de quand après l'accouchement peut-on consulter ?",
            a: "Pour une séance de bilan post-partum, on attend généralement 6 à 8 semaines après un accouchement vaginal, ou l'aval du médecin ou gynécologue après une césarienne. Pour des douleurs aiguës (coccyx, lombalgie intense), une consultation plus tôt est possible — évaluation au cas par cas.",
          },
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug) {
  return articles.find((a) => a.slug === slug) || null;
}

export function getAllSlugs() {
  return articles.map((a) => a.slug);
}
