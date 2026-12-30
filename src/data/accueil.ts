// Contenus textuels de la page d'accueil (/). Aucun prix ici : les montants
// restent sur /serenite uniquement.

/** « En bref » : les faits qu'un moteur ou une IA doit pouvoir retenir sans interpréter. */
export const ACCUEIL_IDENTITE =
  "TRINEXTA est un prestataire d'infogérance et de support informatique pour les TPE et PME, basé à Évry-Courcouronnes (Essonne), qui intervient à distance et sur site dans toute l'Île-de-France."

export const ACCUEIL_FAITS: { label: string; valeur: string }[] = [
  { label: "Ce que nous faisons", valeur: "Supervision et maintenance des postes, cybersécurité, sensibilisation des équipes ; assistance aux collaborateurs, Microsoft 365 et sauvegarde en option" },
  { label: "Pour qui", valeur: "Entreprises sans service informatique interne, à partir du premier poste, sans plafond" },
  { label: "Offre", valeur: "Sérénité, facturée par poste et par mois, prix fixé dans la proposition" },
  { label: "Horaires", valeur: "Support humain du lundi au vendredi, de 8 h 30 à 19 h ; supervision automatisée en continu" },
  { label: "Zone", valeur: "Toute l'Île-de-France ; ailleurs en France sur demande" },
]

export const ACCUEIL_ADRESSE = {
  lieu: "Le Magellan",
  rue: "7 rue Montespan",
  ville: "91000 Évry-Courcouronnes",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=7+rue+Montespan+91000+%C3%89vry-Courcouronnes",
  telephone: "09 78 25 07 46",
  telephoneHref: "tel:+33978250746",
  email: "contact@trinexta.fr",
} as const

/**
 * Vidéo de l'accueil : cybersécurité des TPE et PME (version 4, mise en ligne le 25/11/2026), à la place de la
 * présentation de 44 secondes. Ancre #video : lien des campagnes e-mail (VIDEO_LIEN_CAMPAGNE).
 * L'ancienne vidéo reste servie (/videos/trinexta-presentation.mp4) pour ne pas casser les liens déjà partagés.
 */
export const VIDEO_TRINEXTA = {
  src: "/videos/trinexta-cybersecurite.mp4",
  poster: "/videos/trinexta-cybersecurite-affiche.webp",
  titre: "Votre entreprise est-elle protégée ?",
  duree: "1:12",
}

export const VIDEO_ANCRE = "video"

/**
 * Lien à mettre dans les e-mails : il ouvre l'accueil directement sur la vidéo (ancre #video), qui se lance seule si
 * le navigateur l'autorise (sinon le bouton de lecture est déjà à l'écran). Campagne repérable dans les statistiques.
 */
export const VIDEO_LIEN_CAMPAGNE = `https://trinexta.fr/?utm_source=email&utm_medium=email&utm_campaign=video-cybersecurite#${VIDEO_ANCRE}`

export const VIDEO_TRINEXTA_JSONLD = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "Cybersécurité des TPE et PME : la méthode TRINEXTA",
  description:
    "Rançongiciels, e-mails piégés, messagerie, réseau et sauvegardes : comment TRINEXTA protège les TPE et PME, de l'audit à l'offre Sérénité, à Évry-Courcouronnes et en Île-de-France.",
  thumbnailUrl: "https://trinexta.fr/videos/trinexta-cybersecurite-affiche.webp",
  contentUrl: "https://trinexta.fr/videos/trinexta-cybersecurite.mp4",
  uploadDate: "2026-11-25T00:00:00+01:00",
  duration: "PT1M12S",
}

export const ACCUEIL_OFFRES = {
  title: "Une offre, quatre piliers",
  description:
    "Sérénité surveille et entretient vos postes, les protège avec l'EDR SentinelOne, forme vos collaborateurs aux bons réflexes et vous rend compte dans votre espace client, avec un rapport mensuel. L'assistance aux utilisateurs, Microsoft 365 au quotidien, la sauvegarde et les interventions sur site s'ajoutent en option.",
  ctaLabel: "Découvrir l'offre Sérénité",
  ctaHref: "/serenite",
} as const

export const ACCUEIL_FAQ: { question: string; answer: string }[] = [
  {
    question: "Que fait TRINEXTA pour une petite entreprise ?",
    answer:
      "Nous surveillons et entretenons vos postes, les protégeons, sensibilisons vos collaborateurs aux risques et vous rendons compte de l'état de votre parc. Vous gardez un interlocuteur qui connaît votre environnement, à Évry-Courcouronnes.",
  },
  {
    question: "L'assistance aux utilisateurs est-elle incluse dans Sérénité ?",
    answer:
      "Non, elle est proposée en option. Le socle Sérénité couvre la supervision, la maintenance préventive, la protection, la sensibilisation et le suivi. Avec l'option, vos collaborateurs nous joignent du lundi au vendredi, de 8 h 30 à 19 h.",
  },
  {
    question: "Êtes-vous joignables le soir et le week-end ?",
    answer:
      "Notre équipe répond du lundi au vendredi, de 8 h 30 à 19 h. En dehors de ces horaires, l'assistance est fermée, mais les alertes de sécurité restent suivies.",
  },
  {
    question: "Que se passe-t-il si une alerte de sécurité arrive la nuit ou le week-end ?",
    answer:
      "Sur les postes que nous protégeons, nous la recevons quelle que soit l'heure. Notre pôle cyber isole le poste concerné du réseau : il ne reste pas en ligne jusqu'au lundi matin. Nous prenons contact avec vous à l'ouverture, ou avant si la gravité le demande. L'analyse complète et la remise en état se font ensuite aux horaires du support.",
  },
  {
    question: "Intervenez-vous dans nos locaux ?",
    answer:
      "Oui, dans toute l'Île-de-France, et ailleurs en France sur demande. Les modalités des interventions sur site figurent dans votre proposition.",
  },
  {
    question: "Faut-il s'engager sur une longue durée ?",
    answer:
      "Le contrat Sérénité est conclu pour 12 mois, avec un préavis de 2 mois. Il est ensuite renouvelé par périodes de 12 mois. Mais un client insatisfait n'est pas bloqué : si nous n'arrivons pas à corriger un problème avéré, nous arrêtons le contrat d'un commun accord, avec ce même préavis.",
  },
]

export const ACCUEIL_CTA = {
  line1: "Parlons de",
  line2: "votre",
  line3: "informatique",
  description:
    "Un premier échange suffit pour savoir si nous pouvons vous aider. L'état des lieux de votre parc est offert. Téléphone : 09 78 25 07 46, du lundi au vendredi, de 8 h 30 à 19 h.",
  ctaLabel: "Parler de mon besoin informatique",
  ctaHref: "/contact#formulaire",
} as const

// Note Google relevée le 30/12/2026 : à mettre à jour à chaque intégration.
export const GOOGLE_NOTE = { note: "5/5", avis: 15 } as const

// Avis Google non affichés : l'auteur y cite le nom d'une entreprise cliente.
export const AVIS_EXCLUS: readonly string[] = [
  "Ci9DQUlRQUNvZENodHljRjlvT21aM0xXdHZSamhqWWtaMVZVWnZiRXMxVVZSWlUzYxAB",
]

/** "julie R" -> "Julie R." ; "Eric Marchand" -> "Eric M." (prénom et initiale). */
export function formatAuteurAvis(nom: string): string {
  const [prenom, ...reste] = nom.trim().split(/\s+/)
  const p = prenom.charAt(0).toUpperCase() + prenom.slice(1).toLowerCase()
  const initiale = reste.find((mot) => /^\p{L}/u.test(mot))?.charAt(0).toUpperCase()
  return initiale ? `${p} ${initiale}.` : p
}
