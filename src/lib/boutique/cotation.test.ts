import { describe, expect, it } from "vitest"
import { categoriePoste, cotationPossible, nombrePostes, urlCotation, type ReglesCotation } from "./cotation"
import { encoderPanier, type LigneDetaillee, type LignePanier } from "./panier"
import type { CodeCategorie } from "./types"

const REGLES: ReglesCotation = { seuilPostes: 10, categories: ["poste", "portable", "kit"], chemin: "/commande/cotation" }
const ligne = (slug: string, categorie: CodeCategorie, quantite: number): Pick<LigneDetaillee, "categorie" | "ligne"> => ({ categorie, ligne: { type: "article", slug, quantite } })

describe("cotation de la boutique (règles annoncées par l'espace client)", () => {
  it("compte les catégories annoncées, pas les écrans ni les accessoires", () => {
    const lignes = [ligne("latitude", "portable", 4), ligne("optiplex", "poste", 2), { categorie: "kit" as const, ligne: { type: "kit" as const, slug: "poste", variante: "16go-1ecran" as const, quantite: 3 } }, ligne("p2425h", "ecran", 9), ligne("souris", "accessoire", 20)]
    expect(nombrePostes(lignes, REGLES.categories)).toBe(9)
    expect(cotationPossible(lignes, REGLES)).toBe(false)
  })

  it("propose la cotation au seuil annoncé, en un ou plusieurs modèles ; jamais sans annonce", () => {
    expect(cotationPossible([ligne("latitude", "portable", 10)], REGLES)).toBe(true)
    expect(cotationPossible([ligne("latitude", "portable", 6), ligne("thinkpad", "portable", 4)], REGLES)).toBe(true)
    expect(cotationPossible([ligne("latitude", "portable", 6)], { ...REGLES, seuilPostes: 5 })).toBe(true)
    expect(cotationPossible([ligne("latitude", "portable", 50)], null)).toBe(false)
    expect(categoriePoste("portable", REGLES)).toBe(true)
    expect(categoriePoste("ecran", REGLES)).toBe(false)
    expect(categoriePoste("portable", null)).toBe(false)
  })

  it("envoie le panier encodé vers le chemin annoncé, sur l'hôte de la commande", () => {
    const lignes: LignePanier[] = [{ type: "article", slug: "latitude-5450", quantite: 12 }]
    expect(urlCotation("https://boutique.trinexta.fr/commande", REGLES, lignes)).toBe(`https://boutique.trinexta.fr/commande/cotation?panier=${encoderPanier(lignes)}`)
    expect(urlCotation("https://boutique.staging.example/commande/?x=1", REGLES, lignes)).toBe(`https://boutique.staging.example/commande/cotation?panier=${encoderPanier(lignes)}`)
  })
})
