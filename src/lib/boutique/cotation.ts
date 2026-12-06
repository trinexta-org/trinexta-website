import type { CapacitesBoutique, CodeCategorie } from "./types"
import type { LigneDetaillee, LignePanier } from "./panier"
import { encoderPanier } from "./panier"

// Demande de cotation de la boutique (décision de Valoux du 06/12/2026). Le seuil, les catégories qui comptent comme un
// poste et le chemin du formulaire viennent de l'espace client (GET /capacites) : le site ne recopie aucune de ces
// valeurs, et ne propose la cotation que si l'espace client l'annonce. La commande au prix du catalogue reste possible.

export type ReglesCotation = NonNullable<CapacitesBoutique["cotation"]>

export function nombrePostes(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[], categories: readonly string[]): number {
  return lignes.reduce((n, l) => (categories.includes(l.categorie) ? n + l.ligne.quantite : n), 0)
}

export function cotationPossible(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[], regles: ReglesCotation | null): boolean {
  return regles != null && nombrePostes(lignes, regles.categories) >= regles.seuilPostes
}

/** La catégorie d'une fiche compte-t-elle comme un poste (mention « 10 postes ou plus ») ? */
export function categoriePoste(categorie: CodeCategorie, regles: ReglesCotation | null): boolean {
  return regles != null && regles.categories.includes(categorie)
}

/** Adresse du formulaire de cotation : hôte de la commande (réglable par environnement), chemin annoncé, panier encodé. */
export function urlCotation(commande: string, regles: ReglesCotation, lignes: LignePanier[]): string {
  const u = new URL(regles.chemin, commande)
  u.searchParams.set("panier", encoderPanier(lignes))
  return u.toString()
}
