import { Truck } from "lucide-react"
import { LIVRAISON_TEXTES } from "@/data/boutique"
import { boutique } from "@/lib/boutique/api"
import { euros } from "@/lib/boutique/format"
import { livraisonMinimumHt } from "@/lib/boutique/livraison"
import { cn } from "@/lib/utils"

/** Frais de livraison annoncés sur la fiche et au panier : minimum lu dans l'API, texte sans montant si elle ne répond pas. */
export async function InfoLivraison({ className }: { className?: string }) {
  const r = await boutique().livraison()
  const minimum = r.ok ? livraisonMinimumHt(r.data) : null
  return (
    <p className={cn("flex items-start gap-2 text-sm text-muted-foreground", className)} data-info-livraison>
      <Truck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-secondary-strong" />
      <span>{minimum !== null ? LIVRAISON_TEXTES.avecMinimum(euros(minimum)) : LIVRAISON_TEXTES.sansMinimum}</span>
    </p>
  )
}
