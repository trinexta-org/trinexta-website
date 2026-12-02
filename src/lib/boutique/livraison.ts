import { euros } from "./format"
import type { ReponseLivraison } from "./types"

// Frais de livraison annoncés avant le panier (décision de Valoux du 02/12/2026) : prix coûtant TD SYNNEX lu dans l'API
// de l'espace client (GET /livraison), jamais recopié à la main. La page de commande calcule seule le montant exact.

const TVA = 1.2

/** Prix HT de la première tranche (le minimum par commande), ou null si la grille est vide. */
export function livraisonMinimumHt(r: ReponseLivraison): number | null {
  return r.tranches[0]?.prixHtCentimes ?? null
}

const kg = (g: number) => `${(g / 1000).toLocaleString("fr-FR", { maximumFractionDigits: 3 })} kg`

/** Tranches lisibles (« Jusqu'à 10 kg », « 10 à 25 kg », « Au-delà de 1 000 kg ») avec les prix HT et TTC, `max` au plus. */
export function tranchesLivraison(r: ReponseLivraison, max = 5): { poids: string; ht: string; ttc: string }[] {
  return r.tranches.slice(0, max).map((t, i) => {
    const avant = i === 0 ? null : r.tranches[i - 1].jusquaGrammes
    const poids =
      t.jusquaGrammes === null ? `Au-delà de ${kg(avant ?? 0)}` : avant === null ? `Jusqu'à ${kg(t.jusquaGrammes)}` : `${kg(avant).replace(" kg", "")} à ${kg(t.jusquaGrammes)}`
    return { poids, ht: euros(t.prixHtCentimes), ttc: euros(Math.round(t.prixHtCentimes * TVA)) }
  })
}

/** Réponse de la question « Combien coûte la livraison ? », construite sur la grille. */
export function reponseLivraison(r: ReponseLivraison): string {
  const lignes = tranchesLivraison(r).map((t) => `${t.poids} : ${t.ht} HT`)
  const suite = r.tranches.length > 5 ? " Au-delà, le barème continue selon le poids." : ""
  return `Les frais de livraison sont refacturés au prix coûtant de notre distributeur, une seule fois par commande, selon le poids total : ${lignes.join(" ; ")}.${suite} Le montant exact est calculé et affiché avant le paiement.`
}
