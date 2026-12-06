import type { CodeCategorie } from "./types"
import type { LigneDetaillee } from "./panier"

// Demande de cotation de la boutique (décision de Valoux du 06/12/2026) : à partir de 10 postes, le visiteur
// sélectionne un ou plusieurs modèles dans son panier et demande une cotation. TRINEXTA consulte alors le distributeur
// pour un prix au volume. La commande en ligne reste possible au prix du catalogue.
// La demande passe par le formulaire de contact (besoin « materiel ») : mêmes protections, même enregistrement,
// même notification. Le panier n'y est transmis que sous forme de texte, relu et modifiable par le visiteur.

/** Nombre de postes à partir duquel la boutique propose une cotation. */
export const SEUIL_COTATION_POSTES = 10

/** Catégories qui comptent comme un poste : portable, poste fixe, kit poste de travail (un poste par kit). */
export const CATEGORIES_POSTE: readonly CodeCategorie[] = ["portable", "poste", "kit"]

/** Message transmis au formulaire de contact, le temps de la navigation (stockage de session, lu puis effacé). */
export const CLE_COTATION = "trinexta_boutique_cotation"

/** Borne du message du formulaire de contact (validation zod, 5 000 caractères). */
const MESSAGE_MAX = 5000

export function nombrePostes(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[]): number {
  return lignes.reduce((n, l) => (CATEGORIES_POSTE.includes(l.categorie) ? n + l.ligne.quantite : n), 0)
}

export function cotationPossible(lignes: Pick<LigneDetaillee, "categorie" | "ligne">[]): boolean {
  return nombrePostes(lignes) >= SEUIL_COTATION_POSTES
}

/**
 * Message prérempli de la demande : une ligne par produit, avec la quantité et la référence boutique, sans prix
 * (le prix au volume est l'objet de la cotation). Les lignes retirées du catalogue sont écartées.
 */
export function messageCotation(lignes: LigneDetaillee[]): string {
  const retenues = lignes.filter((l) => l.statut !== "introuvable")
  const postes = nombrePostes(retenues)
  const entete = `Bonjour, je souhaite une cotation pour ${postes} poste${postes > 1 ? "s" : ""} :`
  const pied = "\nLivraison souhaitée (ville, date) : \nInstallation par TRINEXTA : oui / non"
  // Place gardée pour signaler une coupe : le total annoncé dans l'en-tête doit rester cohérent avec la liste.
  const reserve = 120
  let corps = ""
  let ecrites = 0
  for (const l of retenues) {
    const nom = l.variante ? `${l.nom} (${l.variante})` : l.nom
    const ref = l.ligne.type === "kit" ? `${l.ligne.slug}, configuration ${l.ligne.variante}` : l.ligne.slug
    const ligne = `\n- ${l.ligne.quantite} × ${nom} (réf. boutique ${ref})`
    if (entete.length + corps.length + ligne.length + reserve + pied.length > MESSAGE_MAX) break
    corps += ligne
    ecrites++
  }
  const reste = retenues.length - ecrites
  if (reste > 0) {
    const unites = retenues.slice(ecrites).reduce((n, l) => n + l.ligne.quantite, 0)
    corps += `\n- et ${reste} autre${reste > 1 ? "s" : ""} produit${reste > 1 ? "s" : ""} de mon panier (${unites} unité${unites > 1 ? "s" : ""}), liste à vous transmettre`
  }
  return `${entete}${corps}\n${pied}`
}

/** Lien du formulaire de contact pour une cotation : le message suit par le stockage de session (CLE_COTATION). */
export const LIEN_COTATION = "/contact?besoin=materiel&cotation=1#formulaire"
