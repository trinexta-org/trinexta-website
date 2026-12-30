import { getOffreContactHref } from "@/data/offres";

// Contenu de la page /serenite : offre unique, piliers, options, engagements, étapes et FAQ.
// Règle commerciale (28/11/2026) : le seul montant public est « à partir de 37 € HT par poste
// et par mois », et uniquement sur /serenite. Le prix applicable est fixé dans la proposition.

export const SERENITE_DEVIS_HREF = getOffreContactHref("serenite");

export const SERENITE_PRIX = {
  mention: "À partir de",
  montant: "37 €",
  unite: "HT par poste et par mois",
  conditions: "Hors assistance aux utilisateurs. Engagement 12 mois, préavis 2 mois. Le prix applicable et les options figurent dans votre proposition.",
} as const;

// Définition de référence, reprise mot pour mot par le bloc « En bref » et la description du JSON-LD.
export const SERENITE_DEFINITION =
  "L'offre Sérénité de TRINEXTA est un service d'infogérance préventive et de cybersécurité pour les TPE et PME, à partir de 37 € HT par poste et par mois. Elle associe la supervision et la maintenance préventive des postes, la protection par EDR, la sensibilisation des collaborateurs et un espace client pour suivre le parc.";

// Variante sans montant : JSON-LD et toute reprise hors du corps de la page.
export const SERENITE_DEFINITION_SANS_PRIX =
  "Service d'infogérance préventive et de cybersécurité pour les TPE et PME : supervision et maintenance préventive des postes, protection par EDR, sensibilisation des collaborateurs et espace client pour suivre le parc.";

export const SERENITE_HERO = {
  titlePart1: "Sérénité :",
  titlePart2: "votre contrat de maintenance et de suivi informatique",
  accroche: "Vos postes surveillés et entretenus, vos équipes sensibilisées, votre parc suivi dans un espace client.",
  description:
    "Le socle associe supervision, maintenance préventive, protection EDR et sensibilisation, à partir du premier poste. L'assistance aux utilisateurs, Microsoft 365 au quotidien, la sauvegarde et les interventions sur site s'ajoutent en option, selon vos besoins.",
  baseline: "L'humain avant les tickets.",
  ctaPrimary: { label: "Obtenir une proposition Sérénité", href: SERENITE_DEVIS_HREF },
  ctaSecondary: { label: "Voir le contenu de l'offre", href: "#offres" },
} as const;

export const SERENITE_EN_BREF = `${SERENITE_DEFINITION} ${SERENITE_PRIX.conditions}`;

export const SERENITE_INTRO =
  "Avec TRINEXTA Sérénité, vos ordinateurs sont supervisés, entretenus et protégés, vos collaborateurs apprennent les bons réflexes et vous suivez votre parc dans votre espace client. Pour déléguer aussi l'assistance du quotidien, ajoutez-la en option.";

// Les quatre piliers : source unique, reprise par la carte d'offre et la section piliers.
export const SERENITE_PILIERS = [
  {
    num: "01",
    title: "Surveiller et entretenir",
    desc: "Un ordinateur montre souvent des signes de faiblesse avant de tomber en panne. La supervision NinjaOne suit vos postes en continu et la maintenance préventive traite ce qui peut l'être avant l'incident.",
    inclusions: [
      "Supervision automatisée en continu",
      "Inventaire matériel et logiciel",
      "Maintenance préventive",
      "Suivi des mises à jour",
      "Suivi des performances des postes",
    ],
    note: "La supervision fonctionne en continu. Les alertes techniques sont traitées aux horaires du support ; en cas d'alerte de sécurité, le poste est isolé même en dehors.",
    image: "/images/nos-offres/pilier_maintenance.jpg",
  },
  {
    num: "02",
    title: "Protéger",
    desc: "L'EDR SentinelOne utilise l'intelligence artificielle pour repérer les comportements anormaux, que la menace soit connue ou non. Il peut bloquer un programme, le mettre en quarantaine ou isoler le poste, selon sa configuration. Nous vérifions aussi les réglages qui ferment les portes les plus courantes.",
    inclusions: [
      "EDR SentinelOne",
      "Poste isolé en cas d'alerte de sécurité, même hors horaires",
      "Contrôle des réglages de sécurité et du chiffrement",
      "Détection des logiciels obsolètes",
      "Double authentification",
    ],
    note: "Une protection qui réduit les risques, sans promettre une sécurité absolue.",
    image: "/images/nos-offres/pilier-cyber.jpg",
  },
  {
    num: "03",
    title: "Former et sensibiliser",
    desc: "La plupart des attaques commencent par un message piégé. Vos collaborateurs suivent de courtes formations dans l'espace client et repartent avec les bons réflexes.",
    inclusions: [
      "Vidéos d'environ 15 minutes",
      "Quiz dans l'espace client",
      "Attestation de sensibilisation individuelle",
      "Attestation collective de l'entreprise, vérifiable en ligne et valable 12 mois",
    ],
    note: "Une sensibilisation pratique, sans valeur de qualification réglementaire.",
    image: "/images/nos-offres/pilier-support.jpg",
  },
  {
    num: "04",
    title: "Piloter et rendre compte",
    desc: "Vous voyez ce que nous faisons. Votre espace client réunit l'état du parc, les interventions et les rapports, pour décider avec des faits.",
    inclusions: [
      "Espace client",
      "Suivi des interventions",
      "Rapport mensuel",
      "Bilan annuel avec recommandations",
    ],
    note: "Le suivi des interventions ne vaut pas inclusion de l'assistance, proposée en option.",
    image: "/images/nos-offres/serenite.jpg",
  },
] as const;

// Engagements de l'offre (carte tarifaire et FAQ).
export const SERENITE_ENGAGEMENTS = [
  { title: "État des lieux offert", desc: "Nous examinons votre parc avant toute proposition." },
  { title: "0 € de mise en service", desc: "Aucun frais pour déployer les outils sur vos postes." },
  { title: "Conditions écrites", desc: "Engagement de 12 mois, préavis de 2 mois. Pas satisfait et pas de solution : nous arrêtons le contrat avant son terme." },
  { title: "Réversibilité", desc: "En fin de contrat, nous vous remettons l'inventaire, la documentation et les accès." },
] as const;

// Inclus dans le socle / disponibles en option : remplace l'ancien comparatif de formules.
export const SERENITE_SOCLE = [
  "Supervision et maintenance préventive des postes",
  "Protection EDR SentinelOne",
  "Contrôle des réglages de sécurité et double authentification",
  "Formations de sensibilisation et attestations",
  "Espace client, rapport mensuel et bilan annuel",
] as const;

export const SERENITE_EN_OPTION = [
  "Assistance aux utilisateurs : téléphone, e-mail, prise en main à distance",
  "Microsoft 365 au quotidien : comptes, messagerie, Teams, OneDrive",
  "Coordination avec les éditeurs de vos logiciels métier",
  "Sauvegarde, données hébergées en France",
  "Interventions sur site",
] as const;

export const SERENITE_OFFRE_NOTE =
  "Le prix applicable dépend du nombre de postes et des options retenues ; il figure dans votre proposition écrite. Licences, serveurs, NAS, réseau, projets et matériel ne font pas partie du socle et font l'objet d'une proposition distincte. Tarifs HT.";

export const SERENITE_SUPPORT = {
  title: "L'assistance aux utilisateurs, *en option*",
  intro:
    "Un ordinateur qui ralentit, une application métier qui refuse de démarrer, un accès Outlook qui ne répond plus : avec l'option assistance, vos collaborateurs joignent des techniciens qui connaissent votre environnement, du lundi au vendredi de 8 h 30 à 19 h.",
  items: [
    {
      label: "Une assistance pour le quotidien",
      desc: "Les demandes de vos collaborateurs couverts, par téléphone, e-mail et prise en main à distance. Le périmètre est fixé dans votre proposition.",
    },
    {
      label: "Des demandes suivies",
      desc: "Chaque demande est centralisée et visible dans votre espace client. L'historique aide à repérer les problèmes récurrents.",
    },
    {
      label: "Microsoft 365 et logiciels métier",
      desc: "Accompagnement courant sur Outlook, Teams et OneDrive, et coordination avec l'éditeur quand le problème vient de son logiciel. Deux options à ajouter selon vos besoins ; les licences et les migrations restent à part.",
    },
    {
      label: "Arrivées et départs de collaborateurs",
      desc: "Création et fermeture des comptes, des accès et des postes, pour préparer l'arrivée d'un collaborateur et fermer ses accès à son départ.",
    },
  ],
  note: "La supervision est automatisée et fonctionne en continu ; les alertes techniques sont traitées aux horaires du support. En cas d'alerte de sécurité hors horaires, nous isolons le poste concerné. Pour un incident critique signalé pendant les heures d'ouverture, notre objectif est une prise en charge sous 30 minutes : il s'agit du début du traitement, pas d'un délai de résolution.",
  link: { label: "Découvrir l'assistance informatique TRINEXTA", href: "/support-informatique" },
} as const;

export const SERENITE_RAPPORTS = [
  {
    formule: "Chaque mois",
    frequence: "Rapport mensuel",
    desc: "L'état du parc supervisé, les alertes significatives, les mises à jour suivies, les interventions réalisées et les points à traiter.",
  },
  {
    formule: "Chaque année",
    frequence: "Bilan annuel",
    desc: "Une vue d'ensemble de l'année, l'évolution du parc et nos recommandations pour l'année suivante : renouvellements, sécurité, usages.",
  },
] as const;

export const SERENITE_POUR_QUI = {
  essentiel: "Le socle Sérénité convient à une entreprise qui veut des postes surveillés, protégés et à jour, des équipes sensibilisées et un suivi clair, et qui gère elle-même les demandes du quotidien.",
  complete: "Avec l'assistance en option, il convient à un cabinet, une agence, une entreprise du bâtiment ou une PME de services qui veut que ses collaborateurs appellent un support, et non un collègue, quand quelque chose bloque.",
} as const;

// Preuves : interventions réelles, anonymisées (secteur et taille seulement, aucun nom
// de client ni chiffre non vérifié). Le bandeau de logos attend l'accord écrit d'au moins
// deux clients de plus de 20 postes (décision de la direction, 27/10/2026).
export const SERENITE_PREUVES = {
  lienEtudes: { label: "Voir nos 10 cas clients", href: "/cas-clients" },
  experience:
    "Nos techniciens ont assuré le support de proximité de parcs de plus de 800 utilisateurs. Aujourd'hui, nous mettons cette exigence au service des TPE et PME.",
  // Trois cas détaillés de /cas-clients mis en avant (slugs de src/data/cas-clients.ts) ;
  // les autres restent sur /cas-clients pour garder la page légère.
  casEnAvant: [
    "departs-collaborateurs-comptes-licences-cabinet-comptable-essonne",
    "messagerie-partagee-securisee-agence-immobiliere-corbeil-essonnes",
    "sauvegardes-verifiees-entreprise-maintenance-sainte-genevieve-des-bois",
  ],
} as const

export const SERENITE_LOCAL =
  "TRINEXTA est installée au 7 rue Montespan, 91000 Évry-Courcouronnes. Nous accompagnons les entreprises à partir du premier poste, sans plafond, dans le Grand Paris Sud, l'Essonne et toute l'Île-de-France. La supervision suit vos postes où qu'ils soient, sous réserve de compatibilité et d'autorisation.";

export const SERENITE_ETAPES = [
  { title: "Échange et état des lieux, offert", desc: "Nombre de postes, environnement technique, options utiles." },
  { title: "Proposition écrite", desc: "Postes, prix, options et conditions." },
  { title: "Signature", desc: "Engagement de 12 mois. Si l'assistance est retenue, vos collaborateurs peuvent nous joindre dès la signature." },
  { title: "Mise en service", desc: "Nous déployons la supervision et la protection sur les postes compatibles et ouvrons l'espace client, à des créneaux choisis avec vous." },
  { title: "Suivi", desc: "Formations de sensibilisation, rapport mensuel et bilan annuel." },
];

export const SERENITE_OPTIONS = [
  {
    title: "Sauvegarde des données",
    price: "Sur étude",
    desc: "Le socle n'inclut pas la sauvegarde. Nous la proposons en option, après étude de vos données et de votre activité ; les données sauvegardées sont hébergées en France.",
  },
  {
    title: "Serveurs, NAS et réseau",
    price: "Sur proposition",
    desc: "L'offre par poste ne couvre pas l'administration complète de l'infrastructure. Nous l'étudions à part.",
  },
  {
    title: "Projets, licences et matériel",
    price: "Sur proposition",
    desc: "Migration Microsoft 365, renouvellement du parc, nouveaux équipements : proposition distincte. Les licences Microsoft 365 et logiciels ne sont pas incluses.",
  },
];

export const SERENITE_CTA = {
  line1: "Recevez votre",
  line2: "proposition",
  line3: "Sérénité",
  description:
    "Indiquez votre nombre de postes et les options qui vous intéressent : nous revenons vers vous avec une proposition écrite. Téléphone : 09 78 25 07 46, du lundi au vendredi, de 8 h 30 à 19 h.",
  ctaLabel: "Obtenir une proposition Sérénité",
  ctaHref: SERENITE_DEVIS_HREF,
} as const;

export const SERENITE_FAQ: { question: string; answer: string }[] = [
  {
    question: "Combien coûte TRINEXTA Sérénité ?",
    answer:
      "Sérénité démarre à 37 € HT par poste et par mois, hors assistance aux utilisateurs. Le prix applicable dépend du nombre de postes et des options retenues ; il figure dans votre proposition écrite. Aucun frais de mise en service.",
  },
  {
    question: "Que comprend le socle Sérénité ?",
    answer:
      "Quatre piliers. Surveiller et entretenir : supervision automatisée en continu, inventaire, maintenance préventive, mises à jour. Protéger : EDR SentinelOne, contrôle des réglages de sécurité et du chiffrement, détection des logiciels obsolètes, double authentification. Former et sensibiliser : vidéos d'environ 15 minutes, quiz et attestations. Piloter et rendre compte : espace client, suivi des interventions, rapport mensuel et bilan annuel.",
  },
  {
    question: "Quels services sont en option ?",
    answer:
      "L'assistance aux utilisateurs, Microsoft 365 au quotidien, la coordination avec les éditeurs de logiciels métier, la sauvegarde hébergée en France et les interventions sur site. Vous choisissez les options utiles ; elles figurent dans votre proposition.",
  },
  {
    question: "L'assistance aux utilisateurs est-elle incluse ?",
    answer:
      "Non, elle est en option. Sans elle, la supervision, la protection et la maintenance préventive fonctionnent, et les alertes sont traitées par un technicien. Avec elle, vos collaborateurs nous joignent par téléphone, e-mail ou prise en main à distance, du lundi au vendredi de 8 h 30 à 19 h.",
  },
  {
    question: "Comment fonctionnent l'engagement et le préavis ?",
    answer:
      "Le contrat est conclu pour 12 mois, puis renouvelé par périodes de 12 mois. Pour y mettre fin, il suffit de nous prévenir par écrit 2 mois avant l'échéance. Si notre service ne répond pas à vos besoins et que nous n'arrivons pas à le corriger, vous n'attendez pas l'échéance : le préavis de 2 mois démarre.",
  },
  {
    question: "Et si je ne suis pas satisfait ?",
    answer:
      "Vous n'êtes pas bloqué chez nous. Dites-le-nous par écrit dès le premier point qui ne va pas : nous le reprenons avec vous et nous corrigeons. Si le problème est avéré et que nous n'arrivons pas à le régler, nous nous engageons à arrêter le contrat d'un commun accord, sans attendre les 12 mois : le préavis de 2 mois démarre. Nos clients doivent rester parce que le service tient, pas parce qu'un contrat les retient. Le matériel et les licences déjà commandés pour vous restent dus.",
  },
  {
    question: "Que se passe-t-il à la fin du contrat ?",
    answer:
      "Nous vous remettons l'inventaire de votre parc, la documentation et les accès, pour que vous ou un autre prestataire repreniez la main sans perte d'information.",
  },
  {
    question: "Que sont les formations de sensibilisation ?",
    answer:
      "De courtes vidéos d'environ 15 minutes dans votre espace client, suivies d'un quiz. Chaque collaborateur reçoit une attestation de sensibilisation, et l'entreprise une attestation collective vérifiable en ligne, valable 12 mois.",
  },
  {
    question: "Que se passe-t-il si une alerte de sécurité arrive la nuit ou le week-end ?",
    answer:
      "Sur les postes que nous protégeons, nous la recevons quelle que soit l'heure. Notre pôle cyber isole le poste concerné du réseau : il ne reste pas en ligne jusqu'au lundi matin. Nous prenons contact avec vous à l'ouverture, ou avant si la gravité le demande. L'analyse complète et la remise en état se font ensuite aux horaires du support.",
  },
  {
    question: "EDR, RMM, MDR : que couvre Sérénité ?",
    answer:
      "L'EDR (SentinelOne) analyse par intelligence artificielle les comportements suspects sur chaque poste, connus ou inconnus, et peut bloquer ou isoler un poste selon sa configuration. Le RMM (NinjaOne) supervise et entretient les postes à distance. Le MDR désigne une équipe qui surveille des écrans en permanence : il n'est pas inclus dans Sérénité. Hors horaires, nous recevons les alertes de sécurité et isolons le poste concerné.",
  },
  {
    question: "Les licences Microsoft 365 sont-elles incluses ?",
    answer:
      "Non. Les licences sont facturées à part. La gestion courante de Microsoft 365 (comptes, messagerie, Teams, OneDrive) est disponible en option.",
  },
  {
    question: "Mes fichiers sont-ils sauvegardés ?",
    answer:
      "La sauvegarde n'est pas dans le socle. Nous la proposons en option, après étude de vos données et de votre activité. Les données sauvegardées sont hébergées en France.",
  },
  {
    question: "Intervenez-vous sur site ?",
    answer:
      "Oui, dans toute l'Île-de-France, en option. Les interventions sur site sont planifiées avec vous et leurs modalités figurent dans votre proposition.",
  },
  {
    question: "Quelles entreprises peuvent souscrire ?",
    answer:
      "Indépendants, TPE, cabinets, commerces et PME, à partir du premier poste et sans plafond. Les PC Windows et les Mac sont pris en charge ; nous vérifions avant le déploiement que vos postes sont compatibles avec nos outils.",
  },
  {
    question: "Comment obtenir une proposition ?",
    answer:
      "Appelez le 09 78 25 07 46 ou remplissez le formulaire de contact. Nous faisons l'état des lieux de votre parc, offert, puis vous envoyons une proposition écrite.",
  },
];
