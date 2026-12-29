import type { ServicePageProps } from "@/components/services/ServicePage";
import { casLies } from "@/data/cas-clients";

// Page /cloud-sauvegarde. Aucun prix, aucune fréquence ni durée de restauration chiffrée : elles
// sont fixées dans la proposition. Retirés le 28/12/2026 : « disponibilité totale », « résilience à
// toute épreuve », « ne jamais perdre vos données », « sécurité totale », « continuité permanente »,
// contrôle quotidien et alerte immédiate (aucun justificatif).

export const cloudData: ServicePageProps = {
  serviceSlug: "cloud-sauvegarde",
  canonicalPath: "/cloud-sauvegarde",

  hero: {
    titlePart1: "Sauvegarder et restaurer",
    titlePart2: "les données de votre entreprise",
    description:
      "Une sauvegarde utile doit pouvoir être restaurée. Nous étudions vos fichiers, vos usages et vos besoins de restauration pour vous proposer une solution adaptée, avec des données hébergées en France.\n\nPour les TPE et PME d'Évry, de l'Essonne et d'Île-de-France.",
    ctaText: "Étudier mes sauvegardes",
    ctaHref: "/contact?besoin=infogerance#formulaire",
    secondaryCta: {
      text: "Découvrir l'offre Sérénité",
      href: "/serenite",
    },
  },

  problem: {
    subtitle: "Ce que nous rencontrons",
    transition: {
      line1: "Quand la perte de données",
      line2: "menace votre activité",
    },
    title: "Le jour où il faut restaurer, il est trop tard pour vérifier",
    description:
      "Un fichier supprimé, un disque qui lâche, un ordinateur volé, un rançongiciel : l'incident est banal. Ce qui ne l'est pas, c'est de découvrir ce jour-là que la dernière copie date de plusieurs mois, ou qu'elle était branchée sur le poste chiffré.\n\nLa sauvegarde va avec la [protection des postes](/cybersecurite) : l'une réduit le risque d'incident, l'autre prépare la reprise.",
    painPoints: [
      "Un disque externe branché en permanence, sans que personne regarde la date des copies.",
      "Des devis ou une comptabilité qui n'existent que sur un seul ordinateur.",
      "OneDrive ou Google Drive pris pour une sauvegarde.",
      "Aucune restauration jamais essayée.",
    ],
  },

  offer: {
    subtitle: "Ce que nous étudions avec vous",
    title: "De la liste de vos données à l'essai de restauration",
    description:
      "La sauvegarde est une option de Sérénité, ou un projet sur proposition. Nous partons de ce que vous ne pouvez pas perdre, puis du temps pendant lequel vous pouvez vous en passer. Au quotidien, votre équipe garde le même contact : notre [support informatique](/support-informatique).",
    features: [
      {
        title: "Ce qu'il faut sauvegarder",
        desc: "Postes, dossiers partagés, NAS, messagerie et fichiers Microsoft 365 : nous listons avec vous les données utiles, l'endroit où elles se trouvent et qui s'en sert.",
      },
      {
        title: "Plusieurs copies, dont une hors de vos locaux",
        desc: "La règle dite 3-2-1 sert de repère : trois copies, sur deux supports différents, dont une à l'extérieur. En cas de vol, d'incendie ou de rançongiciel, une copie séparée garde ses chances d'être saine.",
      },
      {
        title: "Fréquence et durée de conservation",
        desc: "Une comptabilité saisie tous les jours et des archives ne demandent pas le même rythme. La fréquence des copies et leur durée de conservation sont fixées dans votre proposition.",
      },
      {
        title: "Restauration",
        desc: "Qui demande une restauration, par quel canal, dans quel ordre de priorité : nous l'écrivons avec vous avant l'incident. Un essai sur quelques fichiers montre si la copie est lisible.",
      },
      {
        title: "Accès à distance et NAS",
        desc: "Accès sécurisé à vos dossiers depuis l'extérieur, NAS au bureau quand les volumes le justifient : ces éléments sont étudiés à part et chiffrés dans la proposition.",
      },
    ],
  },

  keyFacts: [
    {
      label: "Dans Sérénité",
      value: "La sauvegarde n'est pas comprise dans le socle. Elle s'ajoute en option, après étude de vos données et de votre activité.",
    },
    {
      label: "Hébergement",
      value: "Les données sauvegardées sont hébergées en France.",
    },
    {
      label: "Fixé dans la proposition",
      value: "Postes et données couverts, fréquence des copies, durée de conservation, modalités de restauration.",
    },
    {
      label: "Limite",
      value: "Une sauvegarde réduit les conséquences d'un incident. Elle ne remplace ni les mises à jour, ni la protection des postes et des comptes.",
    },
  ],

  benefits: {
    subtitle: "Ce qui change avec TRINEXTA",
    title: "Vous savez ce qui est copié, et comment le retrouver",
    items: [
      {
        title: "Un périmètre écrit",
        desc: "La proposition dit quelles données sont couvertes et lesquelles ne le sont pas. Pas de mauvaise surprise le jour de l'incident.",
      },
      {
        title: "Des accès limités",
        desc: "Les droits sur les fichiers et sur les copies sont réservés aux personnes concernées, et retirés au départ d'un collaborateur.",
      },
      {
        title: "Un matériel choisi selon l'usage",
        desc: "Avant de recommander un serveur ou un NAS, nous regardons si vos volumes et votre connexion le justifient.",
      },
      {
        title: "Un interlocuteur pour restaurer",
        desc: "Vous appelez une équipe qui connaît votre environnement, du lundi au vendredi de 8 h 30 à 19 h.",
      },
    ],
  },

  relatedCases: casLies(
    "sauvegardes-verifiees-entreprise-maintenance-sainte-genevieve-des-bois",
    "pc-en-panne-devis-recuperes-entreprise-batiment-evry",
  ),

  faq: [
    {
      question: "Quelle est la différence entre une sauvegarde et une synchronisation ?",
      answer:
        "La synchronisation (OneDrive, Dropbox, Google Drive) recopie l'état actuel de vos fichiers : une suppression ou un chiffrement se répercute partout, avec un retour en arrière limité dans le temps. La sauvegarde conserve des versions séparées, à des dates différentes, pour revenir avant l'erreur ou l'attaque.",
    },
    {
      question: "Où sont stockées mes données ?",
      answer: "Les données sauvegardées sont hébergées en France. Le lieu et le prestataire d'hébergement vous sont précisés dans la proposition.",
    },
    {
      question: "La sauvegarde est-elle comprise dans Sérénité ?",
      answer:
        "Non. Le socle [Sérénité](/serenite) couvre la supervision, la maintenance préventive, la protection des postes et la sensibilisation. La sauvegarde s'ajoute en option, après étude.",
    },
    {
      question: "Combien de temps faut-il pour restaurer mes données ?",
      answer:
        "Cela dépend du volume, de votre connexion et de ce qu'il faut remettre en route : un fichier isolé ne demande pas le même travail qu'un poste entier. Nous définissons avec vous les données à restaurer en premier.",
    },
    {
      question: "Microsoft 365 sauvegarde-t-il déjà mes e-mails et mes fichiers ?",
      answer:
        "Microsoft fait fonctionner le service et garde les éléments supprimés pendant une durée limitée. Au-delà, un e-mail ou un fichier effacé peut ne plus être récupérable. Une sauvegarde dédiée de [Microsoft 365](/microsoft-365) conserve une copie indépendante, en option sur étude.",
    },
    {
      question: "Comment savoir si ma sauvegarde actuelle fonctionne ?",
      answer:
        "Regardez la date de la dernière copie, puis restaurez un fichier au hasard et ouvrez-le. Si vous ne savez pas comment faire, ou si la date vous surprend, décrivez-nous votre installation : nous faisons le point avec vous.",
    },
  ],

  cta: {
    line1: "Votre dernière",
    line2: "sauvegarde",
    line3: "date de quand ?",
    description:
      "Dites-nous où sont vos fichiers et ce que vous ne pouvez pas perdre : nous étudions vos sauvegardes et vous envoyons une proposition écrite. Du lundi au vendredi, de 8 h 30 à 19 h, au 09 78 25 07 46.",
    buttonText: "Étudier mes sauvegardes",
    buttonHref: "/contact?besoin=infogerance#formulaire",
  },

  schemaOverride: {
    name: "Sauvegarde informatique pour TPE et PME",
    serviceType: "Sauvegarde et restauration de données",
    areaServed: ["Essonne", "Île-de-France"],
  },
};
