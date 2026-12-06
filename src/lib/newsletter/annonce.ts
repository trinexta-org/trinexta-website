import { prisma } from "@/lib/db";
import { escapeHtml, sendMail } from "@/lib/mail";
import { articlesMisEnLigneDepuis, type ArticleAnnonce } from "./sanity";

// Annonce d'un article du blog aux abonnés actifs. Un article n'est annoncé
// qu'une fois (table NewsletterEnvoi), qu'il le soit par le webhook Sanity ou
// par le passage programmé.

const COULEUR_NAVY = "#0A233E";
const COULEUR_BLEU = "#5C92B8";

// Fenêtre de rattrapage du passage programmé : un article plus ancien n'est
// jamais annoncé (évite d'envoyer d'anciens articles jamais passés par la table).
export const JOURS_RATTRAPAGE = 3;

function contenuEmail(p: {
  titre: string;
  extrait: string;
  articleUrl: string;
  imageUrl?: string | null;
  desabonnementUrl: string;
}) {
  const image = p.imageUrl
    ? `<img src="${escapeHtml(p.imageUrl)}" alt="" width="560" style="width:100%;max-width:560px;height:auto;border-radius:6px;display:block;margin:0 0 24px 0;" />`
    : "";
  return `<div style="background:#FFFFFF;font-family:Arial,Helvetica,sans-serif;color:${COULEUR_NAVY};padding:24px;max-width:600px;margin:0 auto;">
  <p style="font-size:15px;line-height:1.6;margin:0 0 24px 0;">Bonjour,<br><br>Un nouvel article est en ligne sur le blog TRINEXTA.</p>
  ${image}
  <h2 style="font-size:22px;line-height:1.3;margin:0 0 12px 0;color:${COULEUR_NAVY};">${p.titre}</h2>
  <p style="font-size:15px;line-height:1.6;margin:0 0 24px 0;color:${COULEUR_NAVY};">${p.extrait}</p>
  <a href="${p.articleUrl}" style="background:${COULEUR_NAVY};color:#FFFFFF;font-size:15px;font-weight:bold;text-decoration:none;padding:14px 28px;border-radius:4px;display:inline-block;">Lire l'article</a>
  <p style="margin-top:40px;font-size:12px;line-height:1.5;color:${COULEUR_BLEU};text-align:center;">Vous recevez cet e-mail car vous êtes inscrit à la newsletter TRINEXTA.<br><a href="${p.desabonnementUrl}" style="color:${COULEUR_BLEU};">Se désabonner</a></p>
</div>`;
}

export type ResultatAnnonce =
  | { statut: "deja-annonce" }
  | { statut: "envoye"; envoyes: number; echecs: number }
  | { statut: "echec" };

export async function annoncerArticle(article: ArticleAnnonce, expediteur: string): Promise<ResultatAnnonce> {
  const { slug, titre: titreBrut } = article;

  // Réserve l'envoi : un second appel pour le même article s'arrête ici.
  try {
    await prisma.newsletterEnvoi.create({ data: { slug, titre: titreBrut } });
  } catch (error) {
    if ((error as { code?: string }).code === "P2002") return { statut: "deja-annonce" };
    throw error;
  }

  const abonnes = await prisma.subscriber.findMany({
    where: { isActive: true },
    select: { email: true, token: true },
  });

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://trinexta.fr";
  const titre = escapeHtml(titreBrut);
  const extrait = article.extrait
    ? escapeHtml(article.extrait)
    : "Nos conseils pour l'informatique de votre entreprise.";
  const articleUrl = `${siteUrl}/blog/${encodeURIComponent(slug)}`;

  let envoyes = 0;
  let echecs = 0;
  for (const abonne of abonnes) {
    try {
      await sendMail({
        from: expediteur,
        to: abonne.email,
        subject: `Nouvel article TRINEXTA : ${titreBrut}`,
        html: contenuEmail({
          titre,
          extrait,
          articleUrl,
          imageUrl: article.imageUrl,
          desabonnementUrl: `${siteUrl}/api/newsletter/unsubscribe?token=${abonne.token}`,
        }),
      });
      envoyes += 1;
    } catch (error) {
      echecs += 1;
      console.error("[newsletter] échec d'envoi à un abonné", error);
    }
  }

  if (abonnes.length > 0 && envoyes === 0) {
    // Aucun envoi abouti (messagerie indisponible) : libère l'article pour
    // qu'un prochain passage le renvoie.
    await prisma.newsletterEnvoi.delete({ where: { slug } });
    return { statut: "echec" };
  }

  await prisma.newsletterEnvoi.update({ where: { slug }, data: { destinataires: envoyes } });
  return { statut: "envoye", envoyes, echecs };
}

// Annonce les articles arrivés à leur date de publication depuis peu et pas
// encore annoncés : ce sont ceux qui étaient programmés quand le webhook a reçu
// leur publication.
export async function annoncerArticlesProgrammes(maintenant = new Date()): Promise<number> {
  const expediteur = process.env.NEWSLETTER_FROM_EMAIL;
  if (!expediteur) {
    console.error("[newsletter] NEWSLETTER_FROM_EMAIL manquant : annonces programmées suspendues");
    return 0;
  }

  const depuis = new Date(maintenant.getTime() - JOURS_RATTRAPAGE * 86_400_000).toISOString().slice(0, 10);
  const articles = await articlesMisEnLigneDepuis(depuis);
  if (articles.length === 0) return 0;

  const dejaAnnonces = await prisma.newsletterEnvoi.findMany({
    where: { slug: { in: articles.map((a) => a.slug) } },
    select: { slug: true },
  });
  const annonces = new Set(dejaAnnonces.map((e) => e.slug));

  let nouveaux = 0;
  for (const article of articles) {
    if (annonces.has(article.slug)) continue;
    const resultat = await annoncerArticle(article, expediteur);
    if (resultat.statut === "envoye") nouveaux += 1;
  }
  return nouveaux;
}
