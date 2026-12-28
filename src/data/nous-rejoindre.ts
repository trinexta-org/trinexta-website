// Page /nous-rejoindre. Métiers repris des profils de la page régie (src/data/technicien-sous-regie.ts) et étapes
// de l'argumentaire Talentero. Aucun poste annoncé comme ouvert, aucun salaire ni délai : les offres sont sur talentero.fr.

export const METIERS = [
  {
    titre: "Technicien support utilisateurs",
    texte: "Niveaux 1 et 2 : comptes, mots de passe, logiciels, connexion, lenteurs. Vous aidez l'utilisateur et vous notez la solution.",
  },
  {
    titre: "Technicien de proximité et de parc",
    texte: "Préparation, installation, renouvellement et maintenance des postes, imprimantes et périphériques, chez les clients.",
  },
  {
    titre: "Technicien ou ingénieur systèmes et réseaux",
    texte: "Serveurs, réseau et accès : administration courante, diagnostic et projets d'évolution.",
  },
  {
    titre: "Profils Microsoft 365, déploiement et cybersécurité",
    texte: "Intune, Entra ID, migrations de postes, contrôles de sécurité et sensibilisation des utilisateurs.",
  },
] as const

export const CANDIDATURE_ETAPES = [
  {
    titre: "Votre profil sur Talentero",
    texte: "Les offres et les candidatures passent par talentero.fr, notre plateforme dédiée aux techniciens informatiques.",
  },
  {
    titre: "Un échange et un test",
    texte: "Nous parlons de votre parcours et de ce que vous cherchez, puis nous vérifions vos compétences techniques et votre savoir-être.",
  },
  {
    titre: "Une mission suivie",
    texte: "Vous êtes présenté et préparé au contexte du client, puis nous gardons le contact pendant la mission.",
  },
] as const
