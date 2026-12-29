import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import { ProgressBar } from "@/components/blog/ProgressBar";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { RelatedPostCard } from "@/components/blog/RelatedPostCard";
import { CtaAudit } from "@/components/blog/CtaAudit";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { SearchInput } from "@/components/blog/SearchInput";
import { PortableTextArticle } from "@/components/portable-text-article";
import { PortableTextBlock } from "@portabletext/types";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { generateSlug } from "@/lib/utils";
import { JsonLd, trinextaOrganization } from "@/components/seo/JsonLd";
import { WaveDivider } from "@/components/ui/WaveDivider";
import {
  getArticleBySlug,
  getArticlesPopulaires,
  urlForImage,
  LIBELLES_CATEGORIES,
  formatDatePublication,
  ResumeArticle,
  HeadingTOC,
  type VideoArticle
} from "@/lib/sanity";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { NewsletterCTA } from "@/components/blog/NewsletterCTA";
import { SommaireMobile } from "@/components/blog/SommaireMobile";
import { serviceArticle } from "@/data/blog-services";
import { titreArticle } from "@/lib/seo/titre-article";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const loadArticleBySlug = cache(async (slug: string) => getArticleBySlug(slug));

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await loadArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article introuvable",
    };
  }

  const title = titreArticle(article.seoTitre ?? article.titre);
  const description = article.seoDescription ?? article.extrait;
  const ogImage = article.imageUne?.asset?._ref
    ? [
      {
        url: urlForImage(article.imageUne)
          .width(1200)
          .height(630)
          .fit("crop")
          .auto("format")
          .url(),
        width: 1200,
        height: 630,
        alt: article.imageUne.alt ?? article.titre,
      },
    ]
    : undefined;

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `/blog/${article.slug.current}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/blog/${article.slug.current}`,
      images: ogImage ?? [{ url: "/images/og-default.png", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage[0].url] : ["/images/og-default.png"],
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const [article, populaires] = await Promise.all([
    getArticleBySlug(slug),
    getArticlesPopulaires(3)
  ]);

  if (!article) notFound();

  const headings = extractHeadings(article.contenu || []);

  const imageUrl = article.imageUne?.asset?._ref
    ? urlForImage(article.imageUne)
        .width(1200)
        .height(630)
        .fit("crop")
        .auto("format")
        .url()
    : undefined;

  // Vidéos du corps de l'article, décrites en VideoObject (résultats vidéo des moteurs)
  const videos = (article.contenu || [])
    .filter((b): b is VideoArticle => (b as { _type?: string })._type === "video" && Boolean((b as VideoArticle).url))
    .map((v) => ({
      "@type": "VideoObject",
      name: v.titre || article.titre,
      description: v.description || article.extrait || article.titre,
      ...(v.affiche?.asset?._ref
        ? { thumbnailUrl: [urlForImage(v.affiche).width(1280).height(720).fit("crop").auto("format").url()] }
        : imageUrl ? { thumbnailUrl: [imageUrl] } : {}),
      uploadDate: new Date(article.datePublication).toISOString(),
      ...(v.dureeSecondes ? { duration: `PT${Math.floor(v.dureeSecondes / 60)}M${Math.round(v.dureeSecondes % 60)}S` } : {}),
      contentUrl: v.url as string,
      inLanguage: "fr-FR",
    }));

  const publisherNode = Object.fromEntries(
    Object.entries(trinextaOrganization).filter(([key]) => key !== "@context")
  );
  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.titre,
    description: article.extrait ?? article.titre,
    ...(imageUrl ? { image: [imageUrl] } : {}),
    datePublished: new Date(article.datePublication).toISOString(),
    dateModified: new Date(article._updatedAt || article.datePublication).toISOString(),
    author: {
      "@type": article.auteur ? "Person" : "Organization",
      name: article.auteur || "TRINEXTA",
      url: "https://trinexta.fr",
    },
    publisher: publisherNode,
    ...(videos.length ? { video: videos } : {}),
  };


  return (
    <>
      <JsonLd data={jsonLdData} />
      <BreadcrumbJsonLd 
        items={[
          { name: "Accueil", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: article.titre, url: `/blog/${slug}` }
        ]} 
      />
      <main className="bg-surface min-h-screen">
        <ProgressBar />

        {/* =========================================================
            HERO (sombre)
            ========================================================= */}
        <header className="relative w-full min-h-[40vh] md:min-h-[60vh] flex flex-col justify-center pt-24 pb-8 overflow-hidden bg-primary">
          {article.imageUne && (
            <Image
              src={urlForImage(article.imageUne).width(1200).url()}
              alt={article.titre}
              fill
              preload
              quality={50}
              className="object-cover scale-105 blur-sm"
              sizes="100vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent" />

          <Container className="relative max-w-4xl z-10">
            <div className="flex items-center gap-3 mb-6">
              <span className="bg-secondary-strong text-white px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest shadow-lg">
                {LIBELLES_CATEGORIES[article.categorie] || article.categorie}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.15] mb-8 text-balance drop-shadow-lg text-white">
              {article.titre}
            </h1>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-white/70 font-medium text-sm border-t border-white/20 pt-8 mt-4">
              
              {/* Badge Auteur */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center border border-secondary/30 shadow-inner">
                  <span className="text-secondary-soft font-black text-sm">
                    {article.auteur ? article.auteur.charAt(0).toUpperCase() : "T"}
                  </span>
                </div>
                <span className="text-white font-bold">{article.auteur || "Expert Trinexta"}</span>
              </div>
              
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:block" />
              
              <span>{formatDatePublication(article.datePublication)}</span>
              
              <div className="w-1.5 h-1.5 rounded-full bg-white/20 hidden sm:block" />
              
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                {article.tempsLecture} min de lecture
              </span>
            </div>
          </Container>
        </header>

        {/* =========================================================
            TRANSITION SOMBRE → CLAIR
            ========================================================= */}
        <WaveDivider from="primary" to="surface" amplitude="ample" crossing={1} />

        {/* =========================================================
            CONTENU (clair)
            ========================================================= */}
        <Section className="bg-surface py-10 md:py-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8 md:gap-16">
              <aside className="hidden lg:block w-[240px]">
                <div className="sticky top-32 h-[calc(100vh-160px)] overflow-y-auto no-scrollbar space-y-12 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
                  <TableOfContents headings={headings} />
                  <SearchInput />

                  <div className="px-4">
                    <p className="font-serif text-[10px] font-bold uppercase text-muted-foreground tracking-widest mb-4">
                      Articles populaires
                    </p>
                    <div className="space-y-4">
                      {populaires.map((post) => (
                        <Link
                          key={post.slug.current}
                          href={`/blog/${post.slug.current}`}
                          className="block group"
                        >
                          <p className="text-sm font-medium text-foreground/80 group-hover:text-secondary-strong transition-colors leading-snug">
                            {post.titre}
                          </p>
                          <span className="text-[10px] text-muted-foreground uppercase mt-1 block">
                            {formatDatePublication(post.datePublication)}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
              
              <article className="w-full min-w-0">
                <SommaireMobile titres={headings} />
                <div className="prose prose-lg max-w-full">
                  <PortableTextArticle value={article.contenu} />
                </div>
                <ShareButtons title={article.titre} url={`/blog/${article.slug.current}`} />
                <CtaAudit service={serviceArticle(slug, article.categorie)} />
              </article>
            </div>
          </Container>
        </Section>

        {article.related && article.related.length > 0 && (
          <Section className="bg-surface border-t border-border py-20">
            <Container>
              <div className="flex justify-between items-end mb-12">
                <h2 className="text-3xl font-bold tracking-normal text-foreground">Articles similaires</h2>
                <Link href="/blog" className="text-secondary-strong font-bold hover:underline">Voir tout le blog</Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {article.related.map((relatedPost: ResumeArticle) => (
                  <RelatedPostCard key={relatedPost.slug.current} article={relatedPost} />
                ))}
              </div>
            </Container>
          </Section>

        )}

        {/* =========================================================
            TRANSITION CLAIR → SOMBRE
            ========================================================= */}
        <WaveDivider from="surface" to="primary" amplitude="ample" crossing={2} />

        <NewsletterCTA/>
      </main>
    </>
  );
}

function extractHeadings(value: unknown[]): HeadingTOC[] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is PortableTextBlock & { _key: string; style: "h2" | "h3"; children: { text: string }[] } => {
      const block = item as Record<string, unknown>;

      return (
        typeof block === "object" &&
        block !== null &&
        block._type === "block" &&
        (block.style === "h2" || block.style === "h3") &&
        Array.isArray(block.children) &&
        block.children.length > 0 &&
        typeof block.children[0] === "object" &&
        block.children[0] !== null &&
        typeof (block.children[0] as Record<string, unknown>).text === "string"
      );
    })
    .map((item) => ({
      _key: item._key || "",
      level: item.style,
      text: item.children[0].text,
      id: generateSlug(item.children[0].text),
    }));
}