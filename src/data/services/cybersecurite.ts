import type { ServicePageProps } from "@/components/services/ServicePage";
import { DIAGNOSTIC_LIEN } from "@/data/diagnostic";
import { casLies } from "@/data/cas-clients";

// Page /cybersecurite : textes de la fiche 06 du dossier final (23/10/2026).
// Aucun prix ici : les montants vivent uniquement sur /serenite.
// Retirés : « 24/7 », « temps réel » au sens de veille humaine, « infaillible »,
// certifications non détenues, éditeurs non utilisés (Sophos, Bitdefender).

export const cybersecuriteData: ServicePageProps = {
  serviceSlug: "cybersecurite",
  canonicalPath: "/cybersecurite",

  hero: {
    titlePart1: "Cybersécurité pour TPE et PME",
    titlePart2: "en Essonne",
    description:
      "Un compte compromis ou un ordinateur infecté peut perturber toute une équipe. TRINEXTA protège l'informatique de votre entreprise : protection des postes, réglages de sécurité et sensibilisation de vos collaborateurs.\n\nQuand une alerte survient, une équipe basée à Évry-Courcouronnes vous accompagne.",
    ctaText: "Échanger sur mes risques informatiques",
    ctaHref: "/contact?besoin=cyber#formulaire",
    secondaryCta: {
      text: "Je pense avoir été piraté",
      href: "/charte-assistance",
    },
    tertiaryLink: {
      text: "Tester gratuitement la sécurité de votre site web",
      href: DIAGNOSTIC_LIEN.href,
    },
  },

  problem: {
    subtitle: "Ce qui arrive vraiment",
    transition: {
      line1: "Les risques informatiques",
      line2: "qui menacent votre entreprise",
    },
    title: "Les attaques qui touchent vraiment les TPE et PME",
    description:
      "Les petites entreprises ne sont pas trop petites pour être visées : elles ont souvent moins de protections. Les attaques les plus courantes ne demandent aucune technique avancée, seulement une porte restée ouverte. Le jour de l'incident, la différence se fait entre une entreprise qui sait qui appeler et quoi couper, et une entreprise qui improvise.",
    painPoints: [
      "L'hameçonnage : un faux message Microsoft, une fausse facture ; un clic suffit pour livrer un mot de passe.",
      "Le compte Microsoft 365 compromis : une règle de transfert discrète, puis de fausses demandes de virement envoyées à vos clients.",
      "Le rançongiciel : les fichiers sont chiffrés, l'activité s'arrête.",
      "Le poste oublié : une faille connue reste ouverte des semaines faute de mise à jour.",
      "L'absence de procédure : personne ne sait qui appeler ni quoi couper.",
    ],
  },

  banner: {
    title: "Un incident en cours ?",
    description:
      "Débranchez le poste du réseau sans l'éteindre, ne supprimez rien, et suivez les gestes par situation. Pendant nos horaires, appelez le 09 78 25 07 46.",
    ctaText: "Je pense avoir été piraté",
    ctaHref: "/charte-assistance",
  },

  offer: {
    subtitle: "Ce que nous mettons en place",
    title: "Des protections simples, tenues dans la durée",
    description:
      "Chaque mesure ferme une porte précise. Ensemble, elles couvrent les attaques les plus fréquentes contre les petites entreprises.",
    features: [
      {
        title: "EDR SentinelOne sur chaque poste",
        desc: "Notre EDR s'appuie sur l'intelligence artificielle. Il ne cherche pas seulement les virus déjà connus : il repère les comportements anormaux, peut mettre le fichier en quarantaine et isoler le poste du réseau, selon la configuration retenue avec vous. Inclus dans le socle Sérénité.",
      },
      {
        title: "Mises à jour et inventaire du parc",
        desc: "Les correctifs de sécurité sont suivis par notre supervision, et la liste de vos postes et de leurs protections reste à jour. Un poste oublié est repéré avant d'être exploité. Inclus dans le socle Sérénité.",
      },
      {
        title: "Double authentification",
        desc: "Sur Microsoft 365 et les comptes administrateurs : un mot de passe volé ne suffit plus pour se connecter. C'est la mesure qui bloque la plupart des prises de contrôle de messagerie. Incluse dans le socle Sérénité.",
      },
      {
        title: "Sensibilisation à l'hameçonnage",
        desc: "Les bons réflexes expliqués à vos équipes : reconnaître un faux message, vérifier une demande de changement de RIB, savoir qui prévenir. Des vidéos d'environ 15 minutes et un quiz dans l'espace client, avec une attestation de sensibilisation. Incluse dans le socle Sérénité.",
      },
      {
        title: "Réponse à incident cyber",
        desc: "Si une attaque survient, nous suivons un plan en 8 étapes, de la détection au retour d'expérience. Sa prise en charge est précisée dans votre proposition. La sauvegarde, qui prépare la reprise des données hébergées en France, est une option sur étude.",
      },
    ],
  },

  keyFacts: [
    {
      label: "Protection",
      value: "EDR SentinelOne sur les postes, en complément des mises à jour, de la double authentification et de la sauvegarde.",
    },
    {
      label: "Surveillance",
      value: "Détection automatisée et continue ; analyse des alertes par nos techniciens du lundi au vendredi, de 8 h 30 à 19 h.",
    },
    {
      label: "Dans Sérénité",
      value: "EDR, double authentification, contrôle des réglages de sécurité et sensibilisation sont dans le socle Sérénité ; la réponse à incident est précisée dans votre proposition.",
    },
    {
      label: "Zone",
      value: "Interventions en Essonne et en Île-de-France, depuis Évry-Courcouronnes.",
    },
  ],

  formulas: {
    subtitle: "Dans l'offre Sérénité",
    title: "Ce que comprend Sérénité, ce qui s'ajoute",
    items: [
      {
        badge: "Socle Sérénité",
        title: "Protéger et sensibiliser",
        desc: "Les mesures qui ferment les portes les plus courantes et préparent vos équipes.",
        points: [
          "EDR SentinelOne, alertes traitées par un technicien",
          "Contrôle des réglages de sécurité et du chiffrement",
          "Détection des logiciels obsolètes",
          "Double authentification",
          "Formations de sensibilisation et attestations",
        ],
        cta: {
          text: "Découvrir l'offre Sérénité",
          href: "/serenite",
        },
        highlighted: true,
      },
      {
        badge: "En option",
        title: "Accompagner et sauvegarder",
        desc: "Ce que vous ajoutez selon votre activité.",
        points: [
          "Assistance de vos utilisateurs",
          "Sauvegarde, données hébergées en France",
          "Interventions sur site",
          "Audit de sécurité approfondi, sur proposition",
        ],
        cta: {
          text: "Demander une proposition",
          href: "/contact?type=devis&offre=serenite#formulaire",
        },
      },
    ],
    note: "Le prix applicable et les options retenues figurent dans votre proposition.",
  },

  process: {
    subtitle: "Compte Microsoft 365 piraté",
    title: "Les signes et les premiers gestes",
    description:
      "C'est souvent un client qui donne l'alerte, en s'étonnant d'un changement de RIB. Les signes : des e-mails envoyés que personne n'a écrits, une règle de transfert inconnue, des alertes de connexion depuis un pays inhabituel.",
    steps: [
      {
        title: "Changer le mot de passe",
        desc: "Depuis un appareil sain.",
      },
      {
        title: "Fermer les accès",
        desc: "Révoquer les sessions ouvertes et activer la double authentification.",
      },
      {
        title: "Vérifier la messagerie",
        desc: "Règles de transfert et applications autorisées.",
      },
      {
        title: "Prévenir vos contacts",
        desc: "Si de faux messages sont partis en votre nom.",
      },
      {
        title: "Nous appeler",
        desc: "Au 09 78 25 07 46, du lundi au vendredi de 8 h 30 à 19 h.",
      },
    ],
    cta: {
      text: "Les gestes par situation",
      href: "/charte-assistance",
    },
  },

  localSeo: {
    subtitle: "Audit de cybersécurité",
    title: "Faire le point avant l'incident",
    description:
      "Le point de sécurité que nous menons dans les entreprises de l'Essonne et d'Île-de-France répond à des questions simples. Il est offert : vous recevez une liste de corrections classées par priorité, en distinguant ce qui relève de [Sérénité](/serenite) et ce qui demande une proposition distincte.",
    items: [
      {
        title: "Postes",
        desc: "Tous les postes ont-ils une protection active et des mises à jour récentes ?",
      },
      {
        title: "Comptes",
        desc: "Les comptes Microsoft 365 et administrateurs ont-ils la double authentification ? Les anciens collaborateurs ont-ils encore des accès ?",
      },
      {
        title: "Sauvegarde",
        desc: "Existe-t-il une sauvegarde hors du réseau, déjà restaurée au moins une fois ?",
      },
      {
        title: "Réflexes",
        desc: "Vos équipes savent-elles qui prévenir face à un e-mail douteux ?",
      },
    ],
    ctaText: "Échanger sur mes risques informatiques",
    ctaHref: "/contact?besoin=cyber#formulaire",
  },

  benefits: {
    subtitle: "Détection automatique, traitement humain",
    title: "Un logiciel qui réagit, une équipe qui prend le relais",
    items: [
      {
        title: "Une détection continue",
        desc: "L'EDR surveille vos postes en continu. Face à un comportement suspect, il peut bloquer le programme ou isoler le poste, selon la configuration retenue avec vous. Chaque alerte nous est envoyée.",
      },
      {
        title: "Un poste isolé, même la nuit et le week-end",
        desc: "Notre pôle cyber reçoit l'alerte quelle que soit l'heure et isole le poste concerné. Vous êtes prévenu à l'ouverture, ou avant si c'est grave. Analyse et remise en état du lundi au vendredi, de 8 h 30 à 19 h.",
      },
      {
        title: "Aucune console à surveiller",
        desc: "Vous n'avez rien à paramétrer ni à suivre : nous gérons les protections et vous expliquons simplement ce qui a été fait.",
      },
      {
        title: "Vos logiciels métier préservés",
        desc: "Si l'EDR bloque à tort un logiciel de comptabilité ou de caisse, nous ajoutons une exclusion après vérification, en lien avec l'éditeur si besoin.",
      },
    ],
  },

  incidentResponse: {
    surtitle: "En cas d'incident",
    title: "Notre plan en 8 étapes",
    intro:
      "Quand une attaque survient, chaque étape compte et l'ordre aussi. En cas de violation de données personnelles, une notification à la CNIL peut être nécessaire dans les 72 heures : nous rassemblons avec vous les éléments techniques.",
    items: [
      {
        title: "Détection",
        desc: "EDR, supervision, alerte Microsoft 365 ou signalement d'un utilisateur.",
      },
      {
        title: "Qualification",
        desc: "Nature de l'incident, systèmes et données touchés, criticité.",
      },
      {
        title: "Contention",
        desc: "Isolement des postes, blocage des comptes compromis.",
      },
      {
        title: "Préservation des preuves",
        desc: "Copie avant toute manipulation, journal horodaté.",
      },
      {
        title: "Investigation",
        desc: "Origine, méthode et étendue de l'attaque.",
      },
      {
        title: "Éradication",
        desc: "Nettoyage ou réinstallation, correctifs, nouveaux mots de passe.",
      },
      {
        title: "Restauration",
        desc: "Vérification des sauvegardes, retour progressif à la normale.",
      },
      {
        title: "Retour d'expérience",
        desc: "Causes de l'incident et mesures de renforcement.",
      },
    ],
    ctaLabel: "Je pense avoir été piraté",
    ctaHref: "/charte-assistance",
    planHref: "/plan-reponse-incidents-securite",
  },

  expertise: {
    surtitle: "NIS2, RGPD, assurance cyber",
    title: "Où en êtes-vous ?",
    intro:
      "Nous faisons le point sur votre situation technique et documentons les mesures en place ; le volet juridique reste du ressort de votre conseil.",
    items: [
      "NIS2 vise des entités de secteurs déterminés, selon leur taille et leur activité : le service officiel messervices.cyber.gouv.fr/nis2 indique si vous êtes concerné. Un client ou un donneur d'ordre concerné peut aussi vous demander des mesures de sécurité ;",
      "le RGPD impose à toute entreprise de protéger les données personnelles qu'elle traite, donc ses postes et ses accès ;",
      "les assureurs demandent de plus en plus souvent la double authentification, un EDR ou une sauvegarde testée ;",
      "notre veille s'appuie sur le CERT-FR, l'ANSSI, Cybermalveillance.gouv.fr et les avis de SentinelOne et Microsoft.",
    ],
  },

  caseStudy: {
    surtitle: "Cas client",
    title: "Intervention après le piratage de plusieurs sites web",
    context:
      "Une entreprise francilienne confrontée à une compromission de son infrastructure web.\n\nAprès des dysfonctionnements affectant plusieurs sites internet, dont une boutique e-commerce, TRINEXTA a été sollicitée pour rechercher l'origine de l'incident et engager les premières mesures de sécurisation. L'investigation a permis d'identifier des activités malveillantes remontant à plusieurs semaines, des portes dérobées et des mécanismes de manipulation du référencement naturel.",
    stats: [
      { value: "63", label: "fichiers malveillants isolés et conservés pour l'investigation" },
    ],
    results: [
      "63 fichiers malveillants placés en quarantaine, avec conservation des éléments nécessaires à l'investigation.",
      "Identification d'activités suspectes remontant au 23 septembre 2026.",
      "Neutralisation des mécanismes malveillants identifiés.",
      "Renforcement des accès administratifs et renouvellement d'identifiants sensibles.",
      "Maintien de l'accessibilité des principaux sites lors des opérations initiales.",
    ],
    conclusion:
      "L'intervention a permis d'engager la sécurisation de l'environnement tout en préparant les vérifications nécessaires à une remédiation complète.",
    cta: {
      text: "Lire le cas client",
      href: "/cas-clients/piratage-sites-wordpress-ecommerce",
    },
    note: "Cas client anonymisé. Résultats intermédiaires au 14 octobre 2026.",
  },

  relatedCases: casLies("cybersecurite-tpe-essonne", "messagerie-partagee-securisee-agence-immobiliere-corbeil-essonnes"),

  faq: [
    {
      question: "Le diagnostic gratuit de site web suffit-il à savoir si mon entreprise est protégée ?",
      answer:
        "Non. Le [diagnostic public de site web](/diagnostic-securite) examine des signaux visibles de l'extérieur sur votre site. Il ne regarde ni vos postes, ni vos comptes, ni vos sauvegardes : ces points relèvent d'un état des lieux de votre parc, mené avec vous.",
    },
    {
      question: "Quelle différence entre un antivirus et un EDR ?",
      answer:
        "Un antivirus classique compare les fichiers à une liste de menaces connues. Notre EDR, SentinelOne, utilise l'intelligence artificielle pour analyser aussi le comportement des programmes. Un virus encore inconnu qui se met à chiffrer vos fichiers en série peut ainsi être repéré, bloqué et mis en quarantaine. Aucun outil ne détecte tout : l'EDR complète la double authentification et la [sauvegarde](/cloud-sauvegarde), il ne les remplace pas.",
    },
    {
      question: "Nos logiciels métier restent-ils utilisables ?",
      answer:
        "Oui. Si l'EDR bloque à tort un logiciel de comptabilité ou de caisse, nous ajoutons une exclusion après vérification, en lien avec l'éditeur si besoin.",
    },
    {
      question: "Et si nous sommes piratés un vendredi soir ?",
      answer:
        "Sur un poste que nous protégeons, l'alerte nous parvient même en dehors de nos horaires. Notre pôle cyber isole le poste du réseau : il ne reste pas en ligne tout le week-end. Nous vous contactons à l'ouverture, ou avant si la gravité le demande, puis nous analysons et remettons le poste en état.",
    },
    {
      question: "Que faire si je pense avoir été piraté ?",
      answer:
        "Débranchez le poste du réseau sans l'éteindre, ne supprimez rien et appelez-nous au 09 78 25 07 46 (du lundi au vendredi, 8 h 30 à 19 h). Les gestes par situation sont sur notre page [Assistance cybersécurité](/charte-assistance).",
    },
    {
      question: "Ma PME est-elle concernée par NIS2 ?",
      answer:
        "Cela dépend de votre secteur et de votre taille : le test officiel est sur messervices.cyber.gouv.fr/nis2. Nous préparons avec vous les éléments techniques demandés.",
    },
    {
      question: "La double authentification est-elle comprise dans Sérénité ?",
      answer:
        "Oui. Elle fait partie du socle [Sérénité](/serenite), avec la protection EDR, le contrôle des réglages de sécurité et la sensibilisation de vos équipes à l'hameçonnage.",
    },
  ],

  cta: {
    line1: "Où en est",
    line2: "la sécurité",
    line3: "de votre entreprise ?",
    description:
      "Un échange avec un technicien suffit pour repérer les urgences : postes sans protection, comptes sans double authentification, sauvegarde jamais testée. Ou appelez le 09 78 25 07 46.",
    buttonText: "Échanger sur mes risques informatiques",
    buttonHref: "/contact?besoin=cyber#formulaire",
  },

  schemaOverride: {
    name: "Cybersécurité pour TPE et PME",
    serviceType: "Cybersécurité des postes et des comptes",
    areaServed: ["Essonne", "Île-de-France"],
  },
};
