import type { Besoin } from "@/data/contact-trinexta"
import type { CategorieArticle } from "@/data/categories"

// Page service qui prolonge chaque article de blog (bandeau de fin d'article) : le lecteur trouve la suite logique
// de sa lecture et arrive sur un formulaire déjà orienté. Un article absent de la liste suit sa catégorie.

export interface ServiceArticle {
  intro: string
  ancre: string
  href: string
  besoin: Besoin
}

const SERVICES = {
  cyber: { intro: "Pour protéger vos postes et vos comptes :", ancre: "la cybersécurité des TPE et PME", href: "/cybersecurite", besoin: "cyber" },
  infogerance: { intro: "Pour confier le suivi de votre parc :", ancre: "notre infogérance en Essonne", href: "/infogerance", besoin: "infogerance" },
  contrat: { intro: "Ce que comprend un contrat, en détail :", ancre: "l'offre de maintenance Sérénité", href: "/serenite", besoin: "infogerance" },
  support: { intro: "Pour que vos équipes sachent qui appeler :", ancre: "le support informatique aux entreprises", href: "/support-informatique", besoin: "support" },
  sauvegarde: { intro: "Pour vérifier que vos fichiers peuvent être restaurés :", ancre: "la sauvegarde de vos données", href: "/cloud-sauvegarde", besoin: "infogerance" },
  parc: { intro: "Pour remplacer ou remettre à niveau vos postes :", ancre: "nos interventions sur devis", href: "/services-annexes", besoin: "intervention" },
  materiel: { intro: "Pour choisir vos ordinateurs :", ancre: "la boutique de matériel professionnel", href: "/boutique", besoin: "materiel" },
} as const satisfies Record<string, ServiceArticle>

const PAR_ARTICLE: Record<string, keyof typeof SERVICES> = {
  "choisir-ordinateur-professionnel-configuration": "materiel",
  "renouvellement-parc-informatique-pme-ile-de-france": "parc",
  "maintenance-informatique-pour-petites-entreprises-a-evry-courcouronnes-vos-outils-toujours-operationnels": "contrat",
  "pourquoi-un-helpdesk-local-change-tout-pour-vos-equipes": "support",
  "support-informatique-a-distance-pour-tpe-de-massy-assistance-reactive-et-illimitee": "support",
  "securiser-linformatique-de-votre-entreprise-a-creteil-solutions-simples-et-efficaces": "cyber",
  "cybersecurite-tpe-pme-barometre-france-num-2026": "cyber",
  "cyberattaques-2026-pme-maillon-faible": "cyber",
  "cybersecurite-pour-pme-les-5-menaces-les-plus-frequentes-en-2025": "cyber",
  "cybersecurite-7-habitudes-strategiques-pour-proteger-votre-pme": "cyber",
}

const PAR_CATEGORIE: Record<CategorieArticle, keyof typeof SERVICES> = {
  cybersecurite: "cyber",
  infogerance: "infogerance",
  cloud: "sauvegarde",
  productivite: "infogerance",
  actualites: "infogerance",
}

export function serviceArticle(slug: string, categorie: string): ServiceArticle {
  const cle = PAR_ARTICLE[slug] ?? PAR_CATEGORIE[categorie as CategorieArticle] ?? "infogerance"
  return SERVICES[cle]
}
