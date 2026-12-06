import { describe, expect, it } from "vitest"
import { cotationPossible, messageCotation, nombrePostes, SEUIL_COTATION_POSTES } from "./cotation"
import type { LigneDetaillee } from "./panier"
import type { CodeCategorie } from "./types"

function article(slug: string, categorie: CodeCategorie, quantite: number, statut: LigneDetaillee["statut"] = "ok"): LigneDetaillee {
  return {
    cle: `a:${slug}`,
    ligne: { type: "article", slug, quantite },
    statut,
    nom: `Produit ${slug}`,
    variante: null,
    href: `/boutique/produit/${slug}`,
    image: null,
    categorie,
    prix: null,
    disponibilite: null,
  }
}

const kit: LigneDetaillee = {
  ...article("poste-essentiel", "kit", 3),
  cle: "k:poste-essentiel:16go-1ecran",
  ligne: { type: "kit", slug: "poste-essentiel", variante: "16go-1ecran", quantite: 3 },
  nom: "Poste essentiel",
  variante: "16 Go · 1 écran",
}

describe("cotation de la boutique", () => {
  it("compte les portables, les postes fixes et les kits, pas les écrans ni les accessoires", () => {
    const lignes = [article("latitude", "portable", 4), article("optiplex", "poste", 2), kit, article("p2425h", "ecran", 9), article("souris", "accessoire", 20)]
    expect(nombrePostes(lignes)).toBe(9)
    expect(cotationPossible(lignes)).toBe(false)
  })

  it("propose la cotation à partir de 10 postes, en un ou plusieurs modèles", () => {
    expect(SEUIL_COTATION_POSTES).toBe(10)
    expect(cotationPossible([article("latitude", "portable", 10)])).toBe(true)
    expect(cotationPossible([article("latitude", "portable", 6), article("thinkpad", "portable", 4)])).toBe(true)
    expect(cotationPossible([article("latitude", "portable", 9)])).toBe(false)
  })

  it("rédige un message sans prix, avec quantités et références, et écarte les produits retirés", () => {
    const m = messageCotation([article("latitude", "portable", 8), kit, article("p2425h", "ecran", 11), article("ancien", "portable", 5, "introuvable")])
    expect(m).toContain("cotation pour 11 postes")
    expect(m).toContain("- 8 × Produit latitude (réf. boutique latitude)")
    expect(m).toContain("- 3 × Poste essentiel (16 Go · 1 écran) (réf. boutique poste-essentiel, configuration 16go-1ecran)")
    expect(m).toContain("- 11 × Produit p2425h")
    expect(m).not.toContain("ancien")
    expect(m).not.toMatch(/€/)
  })

  it("reste sous la limite du formulaire de contact, même avec 50 lignes aux noms longs", () => {
    const lignes = Array.from({ length: 50 }, (_, i) => ({ ...article(`modele-${i}`, "portable", 500), nom: "x".repeat(200) }))
    const m = messageCotation(lignes)
    expect(m.length).toBeLessThanOrEqual(5000)
    // La coupe est signalée avec ce qui manque, pour rester cohérente avec le total annoncé.
    const ecrites = (m.match(/^- 500 × /gm) ?? []).length
    expect(ecrites).toBeLessThan(50)
    expect(m).toContain(`et ${50 - ecrites} autres produits de mon panier (${(50 - ecrites) * 500} unités)`)
  })

  it("ne signale aucune coupe quand tout tient", () => {
    expect(messageCotation([article("latitude", "portable", 12)])).not.toContain("autre")
  })
})
