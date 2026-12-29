import type { Metadata } from "next"
import { Section } from "@/components/layout/Section"
import { LegalContent } from "@/components/legal/LegalContent"
import { FinalCTA } from "@/components/FinalCTA"
import { slaData } from "@/data/sla"
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd"
import { OG_IMAGE } from "@/lib/seo/og"

const TITLE = "Horaires et niveaux de service"
const DESCRIPTION =
  "Horaires du support, qualification des incidents et objectifs de prise en charge : consultez les engagements applicables selon votre proposition."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/niveau-de-service",
  },
  openGraph: {
    title: `${TITLE} | TRINEXTA`,
    description: DESCRIPTION,
    url: "/niveau-de-service",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | TRINEXTA`,
    description: DESCRIPTION,
    images: [OG_IMAGE.url],
  },
}

export default function NiveauDeServicePage() {
  return (
     <main className="min-h-screen bg-surface">
      <BreadcrumbJsonLd
        items={[
          { name: "Accueil", url: "/" },
          { name: "Niveaux de service", url: "/niveau-de-service" },
        ]}
      />

      <Section className="bg-surface pt-24 pb-24">
        <LegalContent data={slaData} />
      </Section>

      <FinalCTA
        line1="Vous aider à"
        line2="surmonter vos"
        line3="défis technologiques"
        description="Trinexta by Trustech IT Support simplifie et sécurise votre informatique. Un accompagnement fiable, souple et adapté à votre performance."
        ctaLabel="En savoir plus"
        ctaHref="/serenite"
      />
    </main>
  )
}