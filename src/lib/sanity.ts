import { createImageUrlBuilder } from '@sanity/image-url';
import { createClient } from "@sanity/client";
import type { PortableTextBlock } from "@portabletext/types";
import { type CategorieArticle, LIBELLES_CATEGORIES } from "@/data/categories";
import { ARTICLES_REDIRIGES } from "@/data/articles-rediriges";
export type { CategorieArticle };
export { LIBELLES_CATEGORIES };

type SlugSanity = {
  current: string;
};

export type ResumeArticle = {
  titre: string;
  slug: SlugSanity;
  categorie: CategorieArticle;
  datePublication: string;
  auteur?: string;
  extrait?: string;
  imageUne?: ImageArticle;
  tempsLecture?: number;
  _updatedAt?: string
};

export type ArticleComplet = ResumeArticle & {
  seoTitre?: string;
  seoDescription?: string;
  contenu: CorpsArticle[] | null;
  related?: ResumeArticle[];
};

export interface OptionsRecherchesArticles {
  debut? : number;
  limite? : number;
  categorie? : CategorieArticle;
  query? : string;
  inclureFuturs?: boolean;
}

export interface HeadingTOC {
  _key: string;
  level: "h2" | "h3";
  text: string;
  id: string;
}

export type ImageArticle = {
  _type: "image";
  _key: string;
  alt?: string;
  legende?: string;
  asset?: {
    _ref: string;
    _type: "reference";
  };
};

export type VideoArticle = {
  _type: "video";
  _key: string;
  titre?: string;
  description?: string;
  dureeSecondes?: number;
  transcription?: string;
  url?: string | null;
  mimeType?: string | null;
  sousTitresUrl?: string | null;
  affiche?: { asset?: { _ref: string; _type: "reference" } };
};

export type CorpsArticle = PortableTextBlock | ImageArticle | VideoArticle;

/** Projection GROQ du corps d'article : résout les fichiers des blocs vidéo. */
export const PROJECTION_CONTENU = `contenu[]{
  ...,
  _type == "video" => {
    "url": fichier.asset->url,
    "mimeType": fichier.asset->mimeType,
    "sousTitresUrl": sousTitres.asset->url
  }
}`;

export const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: "2026-05-12",
  useCdn: process.env.NODE_ENV === "production",
});

const imageBuilder = createImageUrlBuilder(sanityClient);

export function urlForImage(source: ImageArticle | NonNullable<VideoArticle["affiche"]>) {
  return imageBuilder.image(source);
}

// Un article redirigé (301) ne doit jamais être lié depuis le site : la liste du
// blog et les articles connexes l'excluent, comme le sitemap.
const SLUGS_REDIRIGES = ARTICLES_REDIRIGES.map((a) => a.slug);
const HORS_REDIRIGES = `!(slug.current in $slugsRediriges)`;

export function formatDatePublication(date: string): string {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  }).format(new Date(date));
}

export async function getArticles(options?: OptionsRecherchesArticles): Promise<{articles: ResumeArticle[]; total: number}> {
  const { debut = 0, limite, categorie, query: searchString, inclureFuturs = false } = options || {};
  const filtre = [
    `_type == "article"`,
    HORS_REDIRIGES,
    categorie ? `categorie == $categorie` : null,
    !inclureFuturs ? `datePublication <= now()` : null
  ].filter(Boolean).join(" && ");

  const possedeLimite = limite !== undefined;
  const fin = possedeLimite ? debut + limite : null;
  
  
  const tranche = (!searchString && possedeLimite) ? `[$debut...$fin]` : `[0...10000]`; 

  const query = `{
    "articles": *[${filtre}] | order(datePublication desc) ${tranche} {
      titre,
      slug,
      categorie,
      datePublication,
      auteur,
      extrait,
      imageUne,
      tempsLecture,
      _updatedAt
    },
    
    "total": count(*[${filtre}])
  }`;

  
  const data = await sanityClient.fetch(query, { 
    slugsRediriges: SLUGS_REDIRIGES,
    categorie, 
    debut: !searchString ? debut : 0, 
    fin: !searchString ? fin : 10000 
  });

  
  if (searchString) {
    
    const normalize = (str: string) => 
      str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

    const normalizedSearch = normalize(searchString);

    
    const filteredArticles = data.articles.filter((article: ResumeArticle) => {
      const titreMatch = normalize(article.titre).includes(normalizedSearch);
      const extraitMatch = article.extrait ? normalize(article.extrait).includes(normalizedSearch) : false;
      return titreMatch || extraitMatch;
    });

    const paginatedArticles = possedeLimite 
      ? filteredArticles.slice(debut, debut + limite) 
      : filteredArticles.slice(debut);

    return {
      articles: paginatedArticles,
      total: filteredArticles.length 
    };
  }

  return data;
}


export async function getArticleBySlug(slug: string): Promise<ArticleComplet | null> {
  return sanityClient.fetch<ArticleComplet | null>(`
    *[_type == "article" && slug.current == $slug && datePublication <= now()][0] {
      _id,
      titre,
      slug,
      categorie,
      datePublication,
      _updatedAt,
      auteur,
      extrait,
      tempsLecture, 
      imageUne,
      seoTitre,
      seoDescription,
      ${PROJECTION_CONTENU},
      "related": *[_type == "article" && ${HORS_REDIRIGES} && categorie == ^.categorie && slug.current != $slug && datePublication <= now()] | order(datePublication desc)[0...3] {
        _id,
        titre,
        slug,
        categorie,
        datePublication,
        _updatedAt,
        auteur,
        extrait,
        imageUne,
        tempsLecture
      }
    }`,
    { slug, slugsRediriges: SLUGS_REDIRIGES }
  );
}


/**
 * Récupère des articles de la même catégorie pour la section "Articles connexes",
 * en excluant l'article actuellement consulté.
 */
export async function getArticlesConnexes(
  slug: string,
  categorie: CategorieArticle,
  limite: number = 3
): Promise<ResumeArticle[]> {
  const query = `*[
    _type == "article" && 
    ${HORS_REDIRIGES} &&
    categorie == $categorie && 
    slug.current != $slug &&
    datePublication <= now()
  ] | order(datePublication desc)[0...$limite] {
    titre,
    slug,
    categorie,
    datePublication,
    auteur,
    extrait,
    imageUne,
    tempsLecture
  }`;

  const params: Record<string, string | number | string[]> = { 
    slugsRediriges: SLUGS_REDIRIGES,
    slug, 
    categorie, 
    limite 
  };

  return sanityClient.fetch<ResumeArticle[]>(query, params);
}

export async function getArticlesPopulaires(limite: number = 3): Promise<ResumeArticle[]> {
  const query = `*[_type == "article" && ${HORS_REDIRIGES} && datePublication <= now()] | order(datePublication desc)[0...($limite)] {
    _id,
    titre,
    slug,
    categorie,
    datePublication,
    auteur,
    extrait,
    imageUne,
    tempsLecture
  }`;

  return sanityClient.fetch<ResumeArticle[]>(query, { limite, slugsRediriges: SLUGS_REDIRIGES });
}
