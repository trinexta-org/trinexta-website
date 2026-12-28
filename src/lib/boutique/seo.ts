import type { JsonLdValue } from "@/components/seo/JsonLd"
import { montantSchema } from "./format"
import { nomComplet } from "./identite"
import type { Article, ArticleResume, Caracteristique, Disponibilite, Kit } from "./types"

// Données structurées de la boutique (schema.org). Prix : TTC en euros, tel que l'API le donne.

type Objet = { [key: string]: JsonLdValue }

/**
 * Vendeur rattaché à l'entité Organization du site (`@id` déclaré dans components/seo/JsonLd.tsx) : moteurs de recherche
 * et moteurs IA relient l'offre à TRINEXTA, son adresse et ses avis, au lieu d'une organisation anonyme.
 */
export const VENDEUR: Objet = { "@type": "Organization", "@id": "https://trinexta.fr/#organization", name: "TRINEXTA", url: "https://trinexta.fr" }

/** Nombre de caractéristiques reprises en `additionalProperty` : l'essentiel d'une fiche, sans la fiche entière. */
export const MAX_PROPRIETES = 25

/**
 * Caractéristiques techniques en PropertyValue (schema.org) : processeur, mémoire, stockage, écran, système… Ce sont les
 * critères que les moteurs IA reprennent pour répondre à « quel portable pro 16 Go » ; sans elles, seuls le nom et le
 * prix sont lisibles par une machine. Valeurs vides et doublons ignorés.
 */
export function proprietesJsonLd(caracteristiques: readonly Caracteristique[]): Objet[] {
  const vues = new Set<string>()
  const proprietes: Objet[] = []
  for (const c of caracteristiques) {
    const nom = c.nom.trim()
    const valeur = c.valeur.trim()
    const cle = nom.toLowerCase()
    if (!nom || !valeur || vues.has(cle)) continue
    vues.add(cle)
    proprietes.push({ "@type": "PropertyValue", name: nom.slice(0, 120), value: valeur.slice(0, 300) })
    if (proprietes.length >= MAX_PROPRIETES) break
  }
  return proprietes
}

export function disponibiliteSchema(d: Disponibilite): string {
  return d === "en stock" ? "https://schema.org/InStock" : "https://schema.org/BackOrder"
}

export function produitJsonLd(a: Article, url: string, images: string[]): Objet {
  const produit: Objet = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: nomComplet(a),
    url,
    category: a.categorie.libelle,
    offers: {
      "@type": "Offer",
      url,
      price: montantSchema(a.prix.ttc),
      priceCurrency: "EUR",
      availability: disponibiliteSchema(a.disponibilite),
      itemCondition: "https://schema.org/NewCondition",
      seller: VENDEUR,
      // Fin de promotion EXCLUE dans l'API : la date du dernier jour valable, sans recalcul de prix.
      ...(a.prix.finPromotion && a.prix.barreTtc !== null ? { priceValidUntil: a.prix.finPromotion.slice(0, 10) } : {}),
    },
  }
  if (a.marque) produit.brand = { "@type": "Brand", name: a.marque.libelle }
  if (a.referenceFabricant) {
    produit.sku = a.referenceFabricant
    produit.mpn = a.referenceFabricant
  }
  if (a.ean && /^\d{13}$/.test(a.ean)) produit.gtin13 = a.ean
  if (images.length) produit.image = images
  const proprietes = proprietesJsonLd(a.caracteristiques ?? [])
  if (proprietes.length) produit.additionalProperty = proprietes
  const texte = a.description ?? a.presentation ?? a.designation
  if (texte) produit.description = texte.slice(0, 5000)
  return produit
}

export function kitJsonLd(k: Kit, url: string): Objet {
  const prix = k.variantes.map((v) => v.prix.ttc)
  // Composition de la première variante (configuration par défaut) : ce que contient le kit, lisible par une machine.
  const composition = k.variantes[0]?.composition ?? []
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: k.nom,
    url,
    ...(k.description ? { description: k.description } : {}),
    brand: { "@type": "Brand", name: "TRINEXTA" },
    ...(composition.length
      ? {
          additionalProperty: [
            {
              "@type": "PropertyValue",
              name: "Composition",
              value: composition.map((l) => `${l.quantite > 1 ? `${l.quantite} × ` : ""}${l.nom}${l.offert ? " (offert)" : ""}`).join(", ").slice(0, 1000),
            },
          ],
        }
      : {}),
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "EUR",
      lowPrice: montantSchema(Math.min(...prix)),
      highPrice: montantSchema(Math.max(...prix)),
      offerCount: k.variantes.length,
      availability: k.variantes.some((v) => v.disponibilite === "en stock")
        ? "https://schema.org/InStock"
        : "https://schema.org/BackOrder",
      seller: VENDEUR,
    },
  }
}

/** Liste de produits d'une page de catégorie ou de kits. */
export function listeJsonLd(nom: string, elements: { nom: string; url: string }[]): Objet {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: nom,
    numberOfItems: elements.length,
    itemListElement: elements.map((e, i) => ({ "@type": "ListItem", position: i + 1, name: e.nom, url: e.url })),
  }
}

export function elementsListe(articles: ArticleResume[], site: string): { nom: string; url: string }[] {
  return articles.map((a) => ({ nom: a.nom, url: `${site}/boutique/produit/${a.slug}` }))
}

export function faqJsonLd(questions: readonly { question: string; reponse: string }[]): Objet {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: { "@type": "Answer", text: q.reponse },
    })),
  }
}
