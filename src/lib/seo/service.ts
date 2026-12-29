import type { JsonLdValue } from "@/components/seo/JsonLd"
import { PRODUCTION_URL } from "@/lib/site"

/** Données structurées Service, rattachées à l'Organization du site. Aucun prix : il figure dans la proposition. */
export function serviceJsonLd(s: {
  nom: string
  type: string
  description: string
  chemin: string
  zones: string[]
}): { [key: string]: JsonLdValue } {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.nom,
    serviceType: s.type,
    description: s.description,
    url: `${PRODUCTION_URL}${s.chemin}`,
    provider: { "@id": `${PRODUCTION_URL}/#organization` },
    areaServed: s.zones,
  }
}
