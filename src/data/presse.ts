/**
 * Articles publiés sur TRINEXTA par des tiers. Source unique pour la page /a-propos,
 * les données structurées (subjectOf) et llms.txt. Vérifier que l'article est en ligne avant d'ajouter une entrée.
 */
export const PORTRAIT_GRAND_PARIS_SUD = {
  titre: "Valoux Prince, fondateur de Trinexta : l'humain avant les tickets",
  media: "Grand Paris Sud",
  mediaUrl: "https://www.grandparissud.fr",
  url: "https://www.grandparissud.fr/entreprises/creer-mon-entreprise/portraits-dentrepreneurs/valoux-prince-fondateur-de-trinexta-lhumain-avant-les-tickets/",
  resume: "Portrait de Valoux Prince et de TRINEXTA, installée au Magellan, à Évry-Courcouronnes.",
} as const

export const PRESSE_SECTION = {
  surtitle: "On parle de nous",
  title: "Grand Paris Sud fait le portrait de TRINEXTA",
  paragraphes: [
    "Un cybercafé familial en Haïti, le support informatique de grandes entreprises, puis la création de TRINEXTA en mars 2025 : l'agglomération raconte le parcours de Valoux Prince, notre fondateur.",
    "Il y explique pourquoi une petite entreprise mérite un interlocuteur qui connaît ses postes et ses équipes, et comment nous travaillons depuis le Magellan, à Évry-Courcouronnes.",
  ],
  reperes: [
    { titre: "Trophée de l'Audace 2026", texte: "Parmi les cinq projets retenus en catégorie Innovation, à Grand Paris Sud." },
    { titre: "Activateur France Num", texte: "Référencée par le programme public qui aide les TPE et PME dans le numérique." },
    { titre: "Charte Emploi et Territoire", texte: "Signée avec la Maison de l'Emploi et de la Formation Grand Paris Sud." },
  ],
  image: "/images/a-propos/valoux-prince.webp",
  imageAlt: "Valoux Prince, fondateur de TRINEXTA",
  ctaLabel: "Lire le portrait sur grandparissud.fr",
} as const
