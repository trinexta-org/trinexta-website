import type { CodeCategorie, CodeNiveau, CodeVariante } from "@/lib/boutique/types"

// Contenus de la boutique de matériel professionnel (lot 4B). Les produits, prix et disponibilités
// viennent de l'API de l'espace client ; ce fichier ne porte que les textes du site.
// Règles : TONE.md, aucun délai ni prix inventé, aucune promesse (« garanti », « 24h/24 »...).

/**
 * Commande et paiement : servis par l'espace client sur un hôte dédié (lot 4C). Le panier y est transmis.
 * Réglable par environnement : staging.trinexta.fr ne doit pas envoyer ses paniers de test vers la commande de
 * production. Lu au build (composant client), référence littérale obligatoire pour que Next.js l'injecte.
 */
export const BOUTIQUE_COMMANDE_URL = process.env.NEXT_PUBLIC_BOUTIQUE_COMMANDE_URL?.trim() || "https://boutique.trinexta.fr/commande"

export const MENTION_PROFESSIONNELS = "Boutique réservée aux professionnels"

export const PANIER_TEXTES = {
  titre: "Votre panier",
  vide: "Votre panier est vide.",
  indicatif:
    "Prix indicatifs, calculés avec les tarifs du catalogue au moment de l'affichage. Le prix, la disponibilité et la livraison sont recalculés et confirmés à la commande.",
  continuer: "Continuer mes achats",
  commander: "Passer commande",
  indisponible: "Ce produit n'est plus proposé : retirez-le pour commander.",
  horsLigne: "Les prix ne peuvent pas être affichés pour le moment. Vous pouvez tout de même commander : ils seront calculés à l'étape suivante.",
  prixChanges: "Des prix ont changé depuis votre dernière visite :",
  conservation: "Sans compte, votre panier est conservé 24 heures sur cet appareil.",
}

/** Cotation à partir de 10 postes (décision de Valoux du 06/12/2026, src/lib/boutique/cotation.ts). */
export const COTATION_TEXTES = {
  titre: "10 postes ou plus ?",
  panier:
    "Pour 10 postes ou plus, nous pouvons consulter notre distributeur pour un prix adapté au volume. Vous pouvez aussi commander tout de suite au prix du catalogue.",
  bouton: "Demander une cotation",
  fiche: "10 postes ou plus : ajoutez un ou plusieurs modèles au panier, puis demandez une cotation.",
}

/** Demande de devis par le formulaire de contact (question sur un produit, besoin particulier). */
export const COMMANDE_BASE = "/contact"

export function lienCommande(p: { slug: string; nom: string; variante?: CodeVariante; kit?: boolean }): string {
  const q = new URLSearchParams({ besoin: "materiel", produit: p.slug, nom: p.nom })
  if (p.variante) q.set("variante", p.variante)
  if (p.kit) q.set("kit", "1")
  return `${COMMANDE_BASE}?${q.toString()}#formulaire`
}

/** Lien de la boutique pour llms.txt et les renvois du site. */
export const BOUTIQUE_LIEN = {
  name: "Boutique",
  href: "/boutique",
  desc: "matériel informatique professionnel (portables, postes, écrans, accessoires, kits poste de travail), prix HT et TTC, installation possible par TRINEXTA",
}

export const BOUTIQUE_HERO = {
  surtitre: "Boutique · espace professionnel",
  titre: "Le matériel de vos équipes, choisi par votre *informaticien*",
  intro:
    "Portables, postes fixes, écrans, stations d'accueil et accessoires des marques que nous installons chez nos clients. Prix affichés en HT et en TTC, installation possible par TRINEXTA.",
}

export const BOUTIQUE_REASSURANCE = [
  {
    titre: "Du matériel professionnel",
    texte: "Gammes pro de Dell, HP, Lenovo, ASUS et Acer, avec fiches techniques complètes et références fabricant.",
  },
  {
    titre: "Installation par TRINEXTA",
    texte: "Vous pouvez recevoir le matériel prêt à l'emploi : nous le préparons, le configurons et l'installons chez vous.",
  },
  {
    titre: "Un interlocuteur à Évry-Courcouronnes",
    texte: "Une question avant d'acheter ? Vous parlez à notre équipe du Magellan, à Évry-Courcouronnes.",
  },
] as const

/** Catégories présentées dans la boutique (les kits ont leurs propres pages). */
export const CATEGORIES_BOUTIQUE: CodeCategorie[] = [
  "portable",
  "poste",
  "ecran",
  "accessoire",
  "peripherique",
  "reseau",
  "impression",
  "telephonie",
  "logiciel",
  "licence",
  "autre",
]

export interface ContenuCategorie {
  /** Nom au pluriel, pour les titres et le fil d'Ariane. */
  titre: string
  /** Titre de la page (balise title), sans « | TRINEXTA ». */
  seoTitre: string
  description: string
  intro: string
  /** Questions qu'un acheteur pose à un moteur ou à une IA avant d'acheter. */
  questions: { question: string; reponse: string }[]
  /** Aide au choix détaillée, sous la liste des produits. */
  conseil?: Conseil
}

export interface Conseil {
  titre: string
  paragraphes: readonly string[]
  cta: string
}

const SANS_QUESTIONS: ContenuCategorie["questions"] = []

export const CONTENU_CATEGORIES: Record<CodeCategorie, ContenuCategorie> = {
  portable: {
    titre: "Ordinateurs portables",
    seoTitre: "Ordinateurs portables professionnels pour PME",
    description:
      "Portables professionnels Dell, HP, Lenovo, ASUS et Acer pour PME : prix HT et TTC, fiches techniques, installation possible par TRINEXTA à Évry.",
    intro:
      "Un portable pro se choisit sur trois points : la mémoire, l'autonomie et la garantie. Pour la bureautique et la visio, 16 Go suffisent. Pour plusieurs outils métier ouverts en même temps, prenez 32 Go.",
    questions: [
      {
        question: "Quel ordinateur portable choisir pour une PME ?",
        reponse:
          "Une gamme professionnelle plutôt qu'une gamme grand public : châssis plus solide, pièces disponibles plus longtemps, outils de gestion à distance. Visez un processeur récent, 16 Go de mémoire et un SSD de 512 Go pour un poste de bureau courant.",
      },
      {
        question: "16 ou 32 Go de mémoire ?",
        reponse:
          "16 Go pour la bureautique, la messagerie et la visio. 32 Go si vos équipes gardent ouverts un logiciel métier lourd, plusieurs navigateurs et des fichiers volumineux à la fois.",
      },
    ],
  },
  poste: {
    titre: "Ordinateurs fixes",
    seoTitre: "Ordinateurs fixes professionnels pour entreprise",
    description:
      "Unités centrales et ordinateurs fixes professionnels pour entreprise : prix HT et TTC, fiches techniques, installation possible par TRINEXTA.",
    intro:
      "Un poste fixe reste le plus durable pour un bureau où l'on ne se déplace pas : plus évolutif qu'un portable, moins cher à performances égales.",
    questions: [
      {
        question: "Portable ou poste fixe pour un collaborateur ?",
        reponse:
          "Fixe si la personne travaille toujours au même bureau. Portable avec station d'accueil si elle alterne bureau, télétravail et réunions.",
      },
    ],
  },
  ecran: {
    titre: "Écrans",
    seoTitre: "Écrans professionnels 24 et 27 pouces",
    description:
      "Écrans professionnels 24 et 27 pouces pour le bureau : pied réglable, connectique USB-C ou HDMI, prix HT et TTC.",
    intro:
      "Un deuxième écran fait gagner du temps dès qu'on travaille sur deux documents à la fois. Pour un bureau standard, 24 pouces suffisent ; 27 pouces pour les tableaux et les plans.",
    questions: [
      {
        question: "Un ou deux écrans par poste ?",
        reponse:
          "Deux écrans pour la comptabilité, la gestion et tous les métiers qui comparent ou recopient des données. Un seul suffit pour la saisie et la messagerie.",
      },
    ],
  },
  accessoire: {
    titre: "Accessoires",
    seoTitre: "Stations d'accueil, sacoches et accessoires pro",
    description:
      "Stations d'accueil USB-C, sacoches, câbles et accessoires pour postes professionnels : prix HT et TTC.",
    intro:
      "La station d'accueil transforme un portable en poste de bureau complet : un seul câble pour l'écran, le réseau, le clavier et la charge. Ajoutez vos accessoires à votre commande de PC : ils partent dans le même colis, et la livraison est comptée une seule fois, sur le poids total de la commande.",
    questions: [
      {
        question: "Quelle station d'accueil choisir ?",
        reponse:
          "Celle de la marque du portable quand elle existe : la compatibilité et les mises à jour sont assurées par le fabricant. Vérifiez le nombre d'écrans pris en charge et la puissance de charge.",
      },
    ],
  },
  peripherique: {
    titre: "Périphériques",
    seoTitre: "Claviers, souris et casques professionnels",
    description:
      "Claviers, souris et casques pour le bureau et la visio : périphériques professionnels, prix HT et TTC.",
    intro:
      "Un bon casque change la qualité des visios plus que n'importe quel réglage. Pour un open space, préférez un modèle avec réduction de bruit du micro.",
    questions: SANS_QUESTIONS,
  },
  reseau: {
    titre: "Réseau",
    seoTitre: "Matériel réseau pour PME",
    description: "Matériel réseau pour PME : prix HT et TTC, installation et configuration possibles par TRINEXTA.",
    intro:
      "Le réseau se dimensionne sur place : avant d'acheter, demandez-nous un avis, nous vous dirons ce qui est utile pour vos locaux.",
    questions: SANS_QUESTIONS,
  },
  impression: {
    titre: "Impression",
    seoTitre: "Imprimantes et impression pour entreprise",
    description:
      "Imprimantes et multifonctions pour TPE et PME : comment choisir, prix HT et TTC, installation et partage sur le réseau possibles par TRINEXTA.",
    intro: "Pour un petit bureau, une imprimante réseau partagée revient souvent moins cher qu'une imprimante par poste.",
    questions: [
      {
        question: "Laser ou jet d'encre pour un bureau ?",
        reponse:
          "Laser noir et blanc pour des factures, des contrats et des courriers : l'impression est rapide et le toner ne sèche pas si vous imprimez peu. Couleur si vos devis ou vos présentations en ont besoin. Comparez aussi le prix et la capacité des consommables, pas seulement celui de l'imprimante.",
      },
      {
        question: "Faut-il une imprimante multifonction ?",
        reponse:
          "Oui si vous numérisez ou copiez des documents, par exemple des pièces signées ou des justificatifs. Une imprimante simple suffit quand vous ne faites qu'imprimer.",
      },
      {
        question: "Comment partager une imprimante entre plusieurs postes ?",
        reponse:
          "Reliez-la au réseau du bureau, par câble ou en Wi-Fi, plutôt qu'à un seul ordinateur : chacun imprime même quand le poste du collègue est éteint. Vérifiez la connectique dans la fiche technique avant de commander.",
      },
      {
        question: "Pouvez-vous installer l'imprimante dans nos locaux ?",
        reponse:
          "Oui, sur proposition : raccordement au réseau, installation sur les postes, réglage de la numérisation et essai avec vos équipes.",
      },
    ],
    conseil: {
      titre: "Choisir une imprimante pour votre entreprise",
      paragraphes: [
        "Trois questions suffisent pour écarter la plupart des modèles : combien de pages imprimez-vous par mois, avez-vous besoin de la couleur, et combien de personnes s'en serviront ? Un volume régulier justifie une laser avec des cartouches de grande capacité ; une impression de temps en temps, un modèle simple.",
        "Regardez ensuite la numérisation. Un chargeur automatique change la journée d'un service qui scanne des liasses de factures. L'impression recto verso, elle, réduit le papier sans que personne ait à y penser.",
        "Le modèle qu'il vous faut n'est pas dans la liste ? Décrivez-nous votre usage : nous cherchons une référence adaptée et vous envoyons une proposition.",
      ],
      cta: "Demander un conseil",
    },
  },
  telephonie: {
    titre: "Téléphonie",
    seoTitre: "Téléphonie professionnelle",
    description: "Matériel de téléphonie professionnelle : prix HT et TTC.",
    intro: "Casques, téléphones et accessoires pour vos appels et vos visios.",
    questions: SANS_QUESTIONS,
  },
  logiciel: {
    titre: "Logiciels",
    seoTitre: "Logiciels professionnels",
    description: "Logiciels professionnels : prix HT et TTC.",
    intro: "Logiciels pour les postes de travail de vos équipes.",
    questions: SANS_QUESTIONS,
  },
  licence: {
    titre: "Licences",
    seoTitre: "Licences professionnelles",
    description: "Licences logicielles professionnelles : prix HT et TTC.",
    intro: "Licences pour les outils de vos équipes.",
    questions: SANS_QUESTIONS,
  },
  kit: {
    titre: "Kits",
    seoTitre: "Kits poste de travail",
    description: "Kits poste de travail complets pour équiper un collaborateur.",
    intro: "",
    questions: SANS_QUESTIONS,
  },
  autre: {
    titre: "Autres équipements",
    seoTitre: "Autres équipements informatiques professionnels",
    description: "Équipements informatiques professionnels : prix HT et TTC.",
    intro: "Le reste du matériel que nous proposons à nos clients.",
    questions: SANS_QUESTIONS,
  },
}

export const KITS_CONTENU = {
  titre: "Kits poste de travail",
  seoTitre: "Kits poste de travail pour équiper un collaborateur",
  description:
    "Kits pour équiper un nouveau salarié : portable, écran, station d'accueil et accessoires. 16 ou 32 Go, un ou deux écrans, prix HT et TTC.",
  intro:
    "Un nouvel arrivant, un poste à remplacer : le kit réunit tout ce qu'il faut pour un bureau complet, choisi par nos techniciens. Vous choisissez la mémoire et le nombre d'écrans, le reste est prévu.",
  listeTitre: "Les kits proposés",
  conseil: {
    titre: "Équiper un nouveau salarié sans rien oublier",
    paragraphes: [
      "Un poste incomplet se remarque le premier matin : pas de câble pour l'écran, pas de casque pour la visio, une station d'accueil incompatible. Un kit réunit des éléments choisis pour fonctionner ensemble, du portable à la sacoche.",
      "Le matériel ne fait pas tout. Il reste à créer le compte et la messagerie, installer les logiciels, donner les bons accès et relier l'imprimante. TRINEXTA peut préparer le poste avant l'arrivée de votre collaborateur, puis l'installer dans vos locaux, sur proposition.",
      "Passez commande assez tôt : la disponibilité est indiquée sur chaque kit et confirmée à la commande.",
    ],
    cta: "Préparer l'arrivée d'un collaborateur",
  } satisfies Conseil,
  questions: [
    {
      question: "Que contient un kit poste de travail ?",
      reponse:
        "Selon la formule : l'ordinateur et son ou ses écrans, ou le poste complet avec station d'accueil, clavier, souris, casque et sacoche. La composition exacte, référence par référence, figure sur la page de chaque kit.",
    },
    {
      question: "Kit complet ou PC et écran seuls ?",
      reponse:
        "Kit complet pour un poste créé de zéro. PC et écran seuls quand le collaborateur garde son clavier, sa souris et son casque.",
    },
    {
      question: "Un ou deux écrans, 16 ou 32 Go ?",
      reponse:
        "16 Go et un écran pour la bureautique et la messagerie. Deux écrans pour la comptabilité, la gestion et les métiers qui comparent des documents. 32 Go si un logiciel métier lourd reste ouvert toute la journée.",
    },
    {
      question: "Pouvez-vous configurer le poste avant la livraison ?",
      reponse:
        "Oui, sur proposition : comptes, messagerie, logiciels et accès sont préparés dans nos locaux d'Évry-Courcouronnes, puis le poste est installé chez vous.",
    },
  ],
}

/** Aide au choix, si l'API n'en fournit pas pour un kit. */
export const AIDE_KIT_PAR_DEFAUT = {
  memoire: [
    {
      titre: "16 Go : le poste de bureau courant",
      texte:
        "Messagerie, Office, navigateur et visio en même temps, sans ralentir. C'est le bon choix pour la plupart des postes administratifs et commerciaux.",
    },
    {
      titre: "32 Go : plusieurs outils lourds à la fois",
      texte:
        "Logiciel métier, gros fichiers Excel, retouche ou plans, avec la visio par-dessus. Pour les profils qui sentent leur poste ramer aujourd'hui.",
    },
  ],
  ecrans:
    "Deux écrans pour ceux qui comparent, recopient ou contrôlent des données toute la journée : comptabilité, gestion, planification. Un seul pour les autres.",
}

/** Aide au choix de la formule d'un kit (kit complet ou PC + écran), affichée quand le kit propose les deux. */
export const AIDE_FORMULE_KIT = {
  titre: "Kit complet ou PC + écran ?",
  texte:
    "Le kit complet équipe un poste de A à Z : clavier, souris, casque, station d'accueil et sacoche compris. PC + écran, c'est l'ordinateur et son ou ses écrans seulement, pour un collaborateur qui a déjà ses accessoires.",
}

export const BOUTIQUE_QUESTIONS = [
  {
    question: "Qui peut acheter sur la boutique TRINEXTA ?",
    reponse:
      "La boutique est un espace professionnel : entreprises, indépendants, associations. Un particulier peut aussi commander ; les prix sont affichés TTC pour tous.",
  },
  {
    question: "Les prix sont-ils HT ou TTC ?",
    reponse:
      "Les deux sont affichés sur chaque produit. L'éco-participation, quand elle s'applique, est indiquée à part.",
  },
  {
    question: "Pouvez-vous installer le matériel ?",
    reponse:
      "Oui. Nous pouvons préparer et configurer le matériel dans nos locaux d'Évry-Courcouronnes puis l'installer chez vous, ou vous le faire livrer directement.",
  },
  {
    question: "Je suis client Sérénité, où sont mes prix ?",
    reponse:
      "Dans votre espace client, rubrique Achats : vous y commandez avec vos conditions et votre code d'achat.",
  },
] as const

/** Frais de livraison annoncés avant le panier (montants lus dans l'API, voir src/lib/boutique/livraison.ts). */
export const LIVRAISON_TEXTES = {
  avecMinimum: (minimumHt: string) =>
    `Livraison au prix coûtant de notre distributeur, selon le poids total : à partir de ${minimumHt} HT par commande. Un seul envoi pour toute la commande ; le montant exact est affiché avant le paiement.`,
  sansMinimum:
    "Livraison au prix coûtant de notre distributeur, selon le poids total, une seule fois par commande ; le montant exact est affiché avant le paiement.",
  question: "Combien coûte la livraison ?",
}

export const BOUTIQUE_REPLI = {
  titre: "La boutique est momentanément indisponible",
  texte:
    "Le catalogue ne répond pas pour le moment. Décrivez-nous le matériel qu'il vous faut : nous vous répondons avec une proposition.",
  cta: "Nous écrire",
  href: "/contact?besoin=materiel#formulaire",
}

/** Libellé de disponibilité, tel que l'API le donne. */
export const DISPONIBILITE_LIBELLE: Record<"en stock" | "sur commande", string> = {
  "en stock": "En stock",
  "sur commande": "Sur commande",
}

/** Tranches de prix proposées en filtre, en euros HT (le paramètre d'URL est en euros). */
/**
 * Comparatif des niveaux de gamme (ordinateurs portables et postes fixes). Les libellés et l'usage conseillé de chaque
 * article viennent de l'API (espace client, src/lib/niveaux-gamme.ts) ; ici, les repères du comparatif, mêmes règles.
 */
export const COMPARATIF_NIVEAUX = {
  titre: "Choisir le bon niveau",
  intro:
    "Chaque ordinateur porte un niveau, calculé à partir de son processeur, de sa mémoire et de sa gamme, jamais de son prix. Du poste bureautique à la configuration la plus puissante, vous choisissez en connaissant l'usage prévu.",
  niveaux: [
    {
      code: "essentiel",
      libelle: "Essentiel",
      pourQui: "Bureautique, messagerie, visioconférence et applications web.",
      repere: "Processeur de classe 3 ou 5 (Core 5, Core Ultra 5, Ryzen 5), 8 à 16 Go de mémoire.",
    },
    {
      code: "performance",
      libelle: "Performance",
      pourQui: "Multitâche, gros fichiers, logiciels métier et déplacements fréquents.",
      repere: "Processeur de classe 7 (Core 7, Core Ultra 7, Ryzen 7) ou 24 Go de mémoire et plus.",
    },
    {
      code: "premium",
      libelle: "Premium",
      pourQui: "Direction, création, 3D et CAO, données lourdes, intelligence artificielle sur le poste.",
      repere: "32 Go de mémoire et plus, processeur de classe 9, station de travail ou gamme haut de gamme du fabricant.",
    },
  ] as const satisfies readonly { code: CodeNiveau; libelle: string; pourQui: string; repere: string }[],
  conseil: "Un doute sur le niveau qu'il vous faut ? Nous vous conseillons gratuitement selon vos logiciels et vos usages.",
}

/** Catégories qui affichent le comparatif des niveaux. */
export const CATEGORIES_NIVEAU: readonly CodeCategorie[] = ["portable", "poste"]

export const TRANCHES_PRIX: { libelle: string; min?: number; max?: number }[] = [
  { libelle: "Moins de 100 € HT", max: 100 },
  { libelle: "100 à 500 € HT", min: 100, max: 500 },
  { libelle: "500 à 1 000 € HT", min: 500, max: 1000 },
  { libelle: "1 000 à 1 500 € HT", min: 1000, max: 1500 },
  { libelle: "Plus de 1 500 € HT", min: 1500 },
]

export const LIBELLES_TRI: { valeur: "" | "prix" | "-prix" | "nouveautes"; libelle: string }[] = [
  { valeur: "", libelle: "Pertinence" },
  { valeur: "prix", libelle: "Prix croissant" },
  { valeur: "-prix", libelle: "Prix décroissant" },
  { valeur: "nouveautes", libelle: "Nouveautés" },
]
