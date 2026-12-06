import { NextResponse } from "next/server";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";
import { z } from "zod";
import { annoncerArticle } from "@/lib/newsletter/annonce";
import { articleEstEnLigne } from "@/lib/newsletter/sanity";

// Webhook Sanity : annonce un nouvel article du blog aux abonnés actifs.
// Rétabli le 28/11/2026 (supprimé par erreur le 24/10 avec le retrait de
// TRINEXTA Studio). Un article n'est annoncé qu'une fois (table NewsletterEnvoi).
// Un article programmé (date de publication future) n'est pas annoncé ici : le
// passage programmé (src/lib/newsletter/planificateur.ts) l'annonce à sa date.

const payloadSchema = z
  .object({
    title: z.string().min(1).optional(),
    titre: z.string().min(1).optional(),
    slug: z.union([z.object({ current: z.string().min(1) }), z.string().min(1)]),
    imageUrl: z.string().url().optional().nullable(),
    extrait: z.string().optional().nullable(),
  })
  .loose()
  .refine((d) => d.title || d.titre, { message: "Titre manquant" });

export async function POST(request: Request) {
  const secret = process.env.SANITY_WEBHOOK_SECRET;
  if (!secret) {
    console.error("[webhooks/sanity] SANITY_WEBHOOK_SECRET manquant");
    return NextResponse.json({ error: "Configuration serveur invalide." }, { status: 500 });
  }

  const signature = request.headers.get(SIGNATURE_HEADER_NAME);
  if (!signature) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  const corps = await request.text();
  let signatureValide = false;
  try {
    signatureValide = await isValidSignature(corps, signature, secret);
  } catch {
    signatureValide = false;
  }
  if (!signatureValide) {
    return NextResponse.json({ error: "Accès refusé." }, { status: 401 });
  }

  let article: z.infer<typeof payloadSchema>;
  try {
    article = payloadSchema.parse(JSON.parse(corps));
  } catch {
    return NextResponse.json({ error: "Format de données invalide." }, { status: 400 });
  }

  const expediteur = process.env.NEWSLETTER_FROM_EMAIL;
  if (!expediteur) {
    console.error("[webhooks/sanity] NEWSLETTER_FROM_EMAIL manquant");
    return NextResponse.json({ error: "Configuration serveur invalide." }, { status: 500 });
  }

  const slug = typeof article.slug === "string" ? article.slug : article.slug.current;
  const titre = (article.title ?? article.titre) as string;

  try {
    if (!(await articleEstEnLigne(slug))) {
      return NextResponse.json(
        { message: "Article programmé : il sera annoncé à sa date de publication." },
        { status: 202 }
      );
    }

    const resultat = await annoncerArticle(
      { slug, titre, extrait: article.extrait, imageUrl: article.imageUrl },
      expediteur
    );
    if (resultat.statut === "deja-annonce") {
      return NextResponse.json({ message: "Article déjà annoncé." }, { status: 200 });
    }
    if (resultat.statut === "echec") {
      return NextResponse.json({ error: "Envoi impossible." }, { status: 502 });
    }
    return NextResponse.json(
      { message: `Article annoncé à ${resultat.envoyes} abonné(s).`, echecs: resultat.echecs },
      { status: 200 }
    );
  } catch (error) {
    console.error("[webhooks/sanity]", error);
    return NextResponse.json({ error: "Erreur lors de l'envoi." }, { status: 500 });
  }
}
