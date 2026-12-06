import { describe, expect, it } from "vitest"
import { cotationPossible, nombrePostes, SEUIL_COTATION_POSTES, urlCotation } from "./cotation"
import { encoderPanier, type LigneDetaillee, type LignePanier } from "./panier"
import type { CodeCategorie } from "./types"

const ligne = (slug: string, categorie: CodeCategorie, quantite: number): Pick<LigneDetaillee, "categorie" | "ligne"> => ({ categorie, ligne: { type: "article", slug, quantite } })

describe("cotation de la boutique", () => {
  it("compte les portables, les postes fixes et les kits, pas les écrans ni les accessoires", () => {
    const lignes = [ligne("latitude", "portable", 4), ligne("optiplex", "poste", 2), { categorie: "kit" as const, ligne: { type: "kit" as const, slug: "poste", variante: "16go-1ecran" as const, quantite: 3 } }, ligne("p2425h", "ecran", 9), ligne("souris", "accessoire", 20)]
    expect(nombrePostes(lignes)).toBe(9)
    expect(cotationPossible(lignes)).toBe(false)
  })

  it("propose la cotation à partir de 10 postes, en un ou plusieurs modèles", () => {
    expect(SEUIL_COTATION_POSTES).toBe(10)
    expect(cotationPossible([ligne("latitude", "portable", 10)])).toBe(true)
    expect(cotationPossible([ligne("latitude", "portable", 6), ligne("thinkpad", "portable", 4)])).toBe(true)
    expect(cotationPossible([ligne("latitude", "portable", 9)])).toBe(false)
  })

  it("envoie le panier encodé vers le formulaire de cotation de la boutique, sans donnée personnelle", () => {
    const lignes: LignePanier[] = [{ type: "article", slug: "latitude-5450", quantite: 12 }]
    expect(urlCotation("https://boutique.trinexta.fr/commande", lignes)).toBe(`https://boutique.trinexta.fr/commande/cotation?panier=${encoderPanier(lignes)}`)
    expect(urlCotation("https://boutique.staging.example/commande/?x=1", lignes)).toBe(`https://boutique.staging.example/commande/cotation?panier=${encoderPanier(lignes)}`)
  })
})
