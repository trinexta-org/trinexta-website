import type { CodeCategorie } from "./types"
import type { LigneDetaillee, LignePanier } from "./panier"
import { encoderPanier } from "./panier"

// Demande de cotation de la boutique (décision de Valoux du 06/12/2026) : à partir de 10 postes, le panier propose une
// cotation. Le formulaire complet (entreprise, service achats, livraison) et le compte vivent sur la boutique
// (boutique.trinexta.fr/commande/cotation, espace client) : le panier y est transmis comme pour la commande, sans
// donnée personnelle. La commande en ligne au prix du catalogue reste possible.

/** Nombre de postes à partir duquel la boutique propose une cotation (même seuil que l'espace client). */
export const SEUIL_COTATION_POSTES = 10

/** Catégories qui comptent comme un poste : portable, poste fixe, kit poste de travail (un poste par kit). */
export const CATEGORIES_POSTE: readonly CodeCategorie[] = ["portable", "poste", "kit"]

export function nombrePostes(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[]): number {
  return lignes.reduce((n, l) => (CATEGORIES_POSTE.includes(l.categorie) ? n + l.ligne.quantite : n), 0)
}

export function cotationPossible(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[]): boolean {
  return nombrePostes(lignes) >= SEUIL_COTATION_POSTES
}

/**
 * Adresse du formulaire de cotation : même hôte que la commande (réglable par environnement), chemin /commande/cotation,
 * panier encodé comme pour la commande.
 */
export function urlCotation(commande: string, lignes: LignePanier[]): string {
  const u = new URL(commande)
  u.pathname = `${u.pathname.replace(/\/$/, "")}/cotation`
  u.search = ""
  u.searchParams.set("panier", encoderPanier(lignes))
  return u.toString()
}
