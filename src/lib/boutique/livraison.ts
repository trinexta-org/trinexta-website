import { euros } from "./format"
import type { ReponseLivraison } from "./types"

// Frais de livraison annoncés avant le panier (décision de Valoux du 02/12/2026) : prix coûtant TD SYNNEX lu dans l'API
// de l'espace client (GET /livraison), jamais recopié à la main. La page de commande calcule seule le montant exact.

const TVA = 1.2

/** Prix HT de la première tranche (le minimum par commande), ou null si la grille est vide. */
export function livraisonMinimumHt(r: ReponseLivraison): number | null {
  return r.tranches[0]?.prixHtCentimes ?? null
}

/**
 * Conditions de livraison de la boutique (décision de Valoux du 05/12/2026) : minimum de commande, seuil à partir duquel
 * TRINEXTA prend en charge le supplément de livraison directe, et prix de la première tranche de part et d'autre du seuil.
 * null si l'API ne les donne pas encore : le site garde alors le texte sans seuil.
 */
export function conditionsLivraison(r: ReponseLivraison): { minimumCommande: number; seuil: number; sousSeuil: number; auSeuil: number } | null {
  const premiere = r.tranches[0]
  if (!premiere || premiere.prixAuSeuilHtCentimes == null || r.commandeMinimumHtCentimes == null || r.seuilLivraisonHtCentimes == null) return null
  return { minimumCommande: r.commandeMinimumHtCentimes, seuil: r.seuilLivraisonHtCentimes, sousSeuil: premiere.prixHtCentimes, auSeuil: premiere.prixAuSeuilHtCentimes }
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
  const c = conditionsLivraison(r)
  const seuil = c
    ? ` À partir de ${euros(c.seuil)} HT de produits, nous prenons en charge le supplément de livraison directe : l'envoi jusqu'à 10 kg passe à ${euros(c.auSeuil)} HT. Minimum de commande : ${euros(c.minimumCommande)} HT de produits.`
    : ""
  return `Les frais de livraison sont refacturés au prix coûtant de notre distributeur, une seule fois par commande, selon le poids total : ${lignes.join(" ; ")}.${suite}${seuil} Le montant exact est calculé et affiché avant le paiement.`
}
