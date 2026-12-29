import { createClient } from "@sanity/client";

// Lectures Sanity de la newsletter : sans CDN, pour voir un article dès sa
// publication et sa date de mise en ligne à jour.
const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-05-12",
  useCdn: false,
});

export type ArticleAnnonce = {
  slug: string;
  titre: string;
  extrait?: string | null;
  imageUrl?: string | null;
};

// Même règle que le blog (src/lib/sanity.ts) : un article n'est en ligne
// qu'une fois sa date de publication atteinte.
const EN_LIGNE = `_type == "article" && !(_id in path("drafts.**")) && datePublication <= now()`;

export async function articleEstEnLigne(slug: string): Promise<boolean> {
  return client.fetch<boolean>(`count(*[${EN_LIGNE} && slug.current == $slug]) > 0`, { slug });
}

// Articles mis en ligne depuis `depuis` (date AAAA-MM-JJ), pour annoncer ceux
// qui étaient programmés au moment de leur publication dans le Studio.
export async function articlesMisEnLigneDepuis(depuis: string): Promise<ArticleAnnonce[]> {
  return client.fetch<ArticleAnnonce[]>(
    `*[${EN_LIGNE} && datePublication >= $depuis] | order(datePublication asc) {
      "slug": slug.current, titre, extrait, "imageUrl": imageUne.asset->url
    }`,
    { depuis },
  );
}
