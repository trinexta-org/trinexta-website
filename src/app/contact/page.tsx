import type { Metadata } from "next";
import { Section } from "@/components/layout/Section";
import { Container } from "@/components/layout/Container";
import { TransitionTitle } from "@/components/TransitionTitle";
import { ContactHero } from "@/components/contact/ContactHero";
import { ContactCards } from "@/components/contact/ContactCards";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { ContactFaq } from "@/components/contact/ContactFaq";
import { SectionFade } from "@/components/ui/SectionFade";
import { ContactMap } from "@/components/contact/ContactMap";
import { FinalCTA } from "@/components/FinalCTA";
import { WaveDivider } from "@/components/ui/WaveDivider";
import { contactFaqs } from "@/components/contact/contactFaqData";
import Link from "next/link";
import { JsonLd, trinextaLocalBusiness } from "@/components/seo/JsonLd";
import { Text } from "@/components/ui/Typography";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";

const DESCRIPTION =
  "Décrivez le besoin informatique de votre entreprise en Essonne. TRINEXTA vous répond pendant les horaires du support et étudie votre demande.";

const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: "https://trinexta.fr/contact",
  about: { "@id": trinextaLocalBusiness["@id"] },
  mainEntity: trinextaLocalBusiness,
};

export const metadata: Metadata = {
  title: { absolute: "Contacter TRINEXTA à Évry-Courcouronnes" },
  description: DESCRIPTION,
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contacter TRINEXTA à Évry-Courcouronnes",
    description: DESCRIPTION,
    url: "/contact",
    type: "website",
    images: [
      {
        url: "/images/og-default.png",
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacter TRINEXTA à Évry-Courcouronnes",
    description: DESCRIPTION,
    images: ["/images/og-default.png"],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: contactFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <main className="bg-primary min-h-screen relative">
      {/* SEO */}
      <JsonLd data={jsonLd} />
      <JsonLd data={contactPageJsonLd} />

      <BreadcrumbJsonLd
        items={[
          {
            name: "Accueil",
            url: "/",
          },
          {
            name: "Contact",
            url: "/contact",
          },
        ]}
      />

      {/* HERO */}
      <ContactHero />

      {/* COORDONNÉES */}
      <ContactCards />

      {/* VAGUE APRÈS LES CONTACT CARDS */}
      <WaveDivider
        from="primary"
        to="surface"
        amplitude="low"
        crossing={1}
      />

      {/* FORMULAIRE */}
      <TransitionTitle
        surtitle="Votre demande"
        line1="Décrivez"
        line2="votre besoin"
      />

      <ContactFormSection />

     

      {/* CARTE */}
      <TransitionTitle
        surtitle="Nous joindre"
        line1="7 rue Montespan"
        line2="Évry-Courcouronnes"
      />

      <ContactMap />

      {/* CTA FINAL */}
      <FinalCTA
        line1="Découvrez"
        line2="l'offre"
        line3="Sérénité"
        description="Surveiller, protéger, sensibiliser et rendre compte : une offre unique, avec l'assistance aux utilisateurs en option. Téléphone : 09 78 25 07 46, du lundi au vendredi, de 8 h 30 à 19 h."
        ctaLabel="Voir l'offre Sérénité"
        ctaHref="/serenite"
      />
       {/* FAQ */}
      <Section
        container={false}
        className="relative overflow-hidden bg-primary pb-32 pt-24"
      >
        <SectionFade edge="both" />

        <Container className="relative z-10">
          <ContactFaq />
          <Text className="mt-10 text-center text-white/70 text-sm md:text-base">
            <Link href="/charte-assistance" className="text-secondary-soft font-bold hover:underline">Ordinateur ou compte piraté</Link>
            {" · "}
            <a href="https://www.cybermalveillance.gouv.fr/" target="_blank" rel="noopener noreferrer" className="text-secondary-soft font-bold hover:underline">cybermalveillance.gouv.fr</a>
            {" · "}
            <Link href="/nous-rejoindre" className="text-secondary-soft font-bold hover:underline">Nous rejoindre</Link>
            {" · "}
            <Link href="/serenite" className="text-secondary-soft font-bold hover:underline">L&apos;offre Sérénité</Link>
          </Text>
        </Container>
      </Section>
    </main>
  );
}