import type { Metadata } from "next"
import { Section } from "@/components/layout/Section"
import { FilAriane } from "@/components/boutique/FilAriane"
import { ContenuPanier } from "@/components/boutique/ContenuPanier"
import { InfoLivraison } from "@/components/boutique/InfoLivraison"
import { PANIER_TEXTES } from "@/data/boutique"
import { aLaFonction, boutique } from "@/lib/boutique/api"
import { ETAPE_ACCUEIL, ETAPE_BOUTIQUE } from "@/lib/boutique/site"

export const metadata: Metadata = {
  title: "Panier de la boutique",
  description: "Votre panier de matériel professionnel TRINEXTA.",
  alternates: { canonical: "/boutique/panier" },
  // Page propre à chaque visiteur : rien à indexer.
  robots: { index: false, follow: true },
}

export default async function PanierPage() {
  // Cotation proposée seulement si l'espace client l'annonce (GET /capacites), avec son seuil.
  const capacites = await boutique().capacites()
  return (
    <Section className="py-8 md:py-12 lg:py-14">
      <div className="flex flex-col gap-8">
        <FilAriane etapes={[ETAPE_ACCUEIL, ETAPE_BOUTIQUE, { nom: "Panier", url: "/boutique/panier" }]} />
        <h1 className="text-3xl font-black text-primary md:text-4xl">{PANIER_TEXTES.titre}</h1>
        <ContenuPanier cotation={aLaFonction(capacites, "cotation") ? capacites.cotation : null} />
        <InfoLivraison />
      </div>
    </Section>
  )
}
