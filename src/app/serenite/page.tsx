import { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FaqSection } from "@/components/shared/FaqSection";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { TransitionTitle } from "@/components/TransitionTitle";
import { Button } from "@/components/ui/Button";
import { Heading, Text } from "@/components/ui/Typography";
import { SereniteHero } from "@/components/serenite/SereniteHero";
import { SereniteIntro } from "@/components/serenite/SereniteIntro";
import { SereniteOffres } from "@/components/serenite/SereniteOffres";
import { SereniteComparatif } from "@/components/serenite/SereniteComparatif";
import { SerenitePillars } from "@/components/serenite/SerenitePillars";
import { SereniteConcret } from "@/components/serenite/SereniteConcret";
import { SereniteRapports } from "@/components/serenite/SereniteRapports";
import { SereniteTargets } from "@/components/serenite/SereniteTargets";
import { SereniteEtapes } from "@/components/serenite/SereniteEtapes";
import { SereniteOptions } from "@/components/serenite/SereniteOptions";
import { SerenitePreuves } from "@/components/serenite/SerenitePreuves";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { FinalCTA } from "@/components/FinalCTA";
import {
  SERENITE_CTA,
  SERENITE_DEFINITION_SANS_PRIX,
  SERENITE_DEVIS_HREF,
  SERENITE_EN_BREF,
  SERENITE_FAQ,
  SERENITE_LOCAL,
} from "@/data/serenite";

const TITLE = "Contrat de maintenance informatique PME | TRINEXTA";
const DESCRIPTION =
  "Sérénité, dès 37 € HT par poste et par mois : supervision, maintenance, EDR, sensibilisation. Assistance en option. Engagement 12 mois, préavis 2 mois.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: "/serenite",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/serenite",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-default.png"],
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: SERENITE_FAQ.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.answer.replace(/\s*\n+\s*/g, " "),
    },
  })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "TRINEXTA Sérénité",
  serviceType: "Infogérance informatique",
  description: SERENITE_DEFINITION_SANS_PRIX,
  url: "https://trinexta.fr/serenite",
  provider: { "@id": "https://trinexta.fr/#organization" },
  areaServed: ["Essonne", "Île-de-France"],
  // Pas de prix fixe en Offer : le prix applicable est fixé dans la proposition.
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Options Sérénité",
    itemListElement: [
      "Assistance aux utilisateurs",
      "Microsoft 365 au quotidien",
      "Coordination avec les éditeurs de logiciels métier",
      "Sauvegarde hébergée en France",
      "Interventions sur site",
    ].map((name) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })),
  },
};

/*
 * Section a en-tete compact (surtitre + h2), meme grammaire que ServicePage.
 * Le grand TransitionTitle est reserve a la section Tarifs.
 */
function Bloc({
  surtitle,
  title,
  intro,
  id,
  children,
}: {
  surtitle: string;
  title: string;
  intro?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <Section id={id} container={false} className="py-0 md:py-0 lg:py-0 scroll-mt-32">
      <Container className="max-w-[1400px]">
        <div className="text-center max-w-3xl mx-auto space-y-3 md:space-y-4 mb-10 md:mb-12">
          <span className="text-secondary-strong text-xs font-mono font-bold uppercase tracking-widest block">
            {surtitle}
          </span>
          <Heading as="h2" className="text-primary text-3xl md:text-4xl">
            {title}
          </Heading>
          {intro && (
            <Text className="text-primary/75 text-base md:text-lg leading-relaxed">{intro}</Text>
          )}
        </div>
        {children}
      </Container>
    </Section>
  );
}

export default function SerenitePage() {
  return (
    <main className="bg-primary min-h-screen relative pb-24">
      <JsonLd data={faqJsonLd} />
      <JsonLd data={serviceJsonLd} />
      <BreadcrumbJsonLd items={[{ name: "Accueil", url: "/" }, { name: "Offre Sérénité", url: "/serenite" }]} />

      <section className="relative bg-primary">
        <SereniteHero />

        <div className="w-full relative z-10 pt-8 pb-8 md:pb-12">
          <Section container={false} className="py-0 md:py-0 lg:py-0">
            <Container className="max-w-[1400px]">
              <SereniteIntro />
              <Text className="max-w-4xl text-white/80 text-base md:text-lg leading-relaxed">
                <strong className="text-white">En bref.</strong> {SERENITE_EN_BREF}
              </Text>
            </Container>
          </Section>
        </div>
      </section>

      <WaveDivider from="primary" to="surface" amplitude="ample" crossing={1} />

      <section className="relative bg-surface">
        <div id="offres" className="scroll-mt-32 pt-4">
          <TransitionTitle surtitle="L'offre" line1="Une offre," line2="quatre piliers" />
          <Section container={false} className="pt-0 md:pt-0 lg:pt-0 pb-16 md:pb-20 lg:pb-20">
            <Container className="max-w-[1400px] space-y-12 md:space-y-16">
              <SereniteOffres />
              <SereniteComparatif />
              <div className="flex justify-center">
                <Button asChild variant="secondary" size="lg" className="text-white">
                  <Link href={SERENITE_DEVIS_HREF}>Obtenir une proposition Sérénité</Link>
                </Button>
              </div>
            </Container>
          </Section>
        </div>

        <div className="space-y-16 md:space-y-24 pb-16 md:pb-24">
          <Bloc surtitle="Sur le terrain" title="Ce que nous avons *réglé* pour nos clients">
            <SerenitePreuves />
          </Bloc>

          <Bloc surtitle="Les quatre piliers" title="Ce que *Sérénité* fait pour vous">
            <SerenitePillars />
          </Bloc>

          <SereniteConcret />

          <Bloc surtitle="Piloter et rendre compte" title="Des rapports pour *piloter* votre informatique">
            <SereniteRapports />
          </Bloc>

          <Bloc surtitle="Pour qui" title="Pour quelles *entreprises* ?" intro={SERENITE_LOCAL}>
            <SereniteTargets />
          </Bloc>

          <Bloc surtitle="Mise en place" title="Comment démarrer avec *Sérénité* ?">
            <SereniteEtapes />
            <Text className="mt-10 text-center text-primary/75 text-base md:text-lg leading-relaxed">
              Nos conditions sont écrites : horaires, périmètre, objectifs de prise en charge et conditions de résiliation sont publiés avant toute signature.{" "}
              <Link href="/infogerance" className="text-primary font-bold underline decoration-secondary underline-offset-4">Notre infogérance en détail</Link>
              {" · "}
              <Link href="/niveau-de-service" className="text-primary font-bold underline decoration-secondary underline-offset-4">Nos niveaux de service</Link>
              {" · "}
              <Link href="/cgv" className="text-primary font-bold underline decoration-secondary underline-offset-4">Conditions générales de vente</Link>
              {" · "}
              <Link href="/cas-clients/modernisation-it-pme-essonne" className="text-primary font-bold underline decoration-secondary underline-offset-4">Modernisation du parc d&apos;une PME en Essonne</Link>
            </Text>
          </Bloc>

          <Bloc surtitle="Hors socle" title="Ce qui n'est pas dans le *socle*">
            <div className="space-y-10">
              <SereniteOptions />
              <div className="flex justify-center">
                <Button asChild variant="outline" size="lg">
                  <Link href={SERENITE_DEVIS_HREF}>Obtenir une proposition Sérénité</Link>
                </Button>
              </div>
            </div>
          </Bloc>
        </div>
      </section>

      <FinalCTA
        line1={SERENITE_CTA.line1}
        line2={SERENITE_CTA.line2}
        line3={SERENITE_CTA.line3}
        description={SERENITE_CTA.description}
        ctaLabel={SERENITE_CTA.ctaLabel}
        ctaHref={SERENITE_CTA.ctaHref}
      />

      <div className="bg-primary pt-12 pb-24 text-center px-6">
        <Heading as="h2" className="text-white">
          Questions fréquentes sur l&apos;offre *Sérénité*
        </Heading>
      </div>
      <FaqSection faqs={SERENITE_FAQ} />
    </main>
  );
}
