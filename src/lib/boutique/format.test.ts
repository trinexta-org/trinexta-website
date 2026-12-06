import { describe, expect, it } from "vitest"
import { canonicalListe, dernierJourPromotion, etiquetteReduction, euros, lienListe, lireCriteres, montantSchema, urlImage } from "./format"

describe("format de la boutique", () => {
  it("affiche les centimes en euros, sans recalcul", () => {
    expect(euros(129600).replace(/\s/g, " ")).toBe("1 296,00 €")
    expect(montantSchema(129600)).toBe("1296.00")
  })

  it("préfixe seulement les images de l'API", () => {
    expect(urlImage("/api/public/boutique/images/abc?l=480", "https://api.test/")).toBe("https://api.test/api/public/boutique/images/abc?l=480")
    expect(urlImage("https://ailleurs.test/x.png", "https://api.test")).toBeNull()
    expect(urlImage("/api/public/boutique/catalogue", "https://api.test")).toBeNull()
  })

  it("ignore les paramètres mal formés et convertit les prix en centimes HT", () => {
    const c = lireCriteres({ marque: "Lenovo<script>", prixMin: "500", prixMax: "abc", tri: "hasard", page: "-2", q: "  thinkpad  " }, "portable")
    expect(c).toMatchObject({ categorie: "portable", marque: undefined, prixMin: 50000, prixMax: undefined, tri: undefined, page: 1, q: "thinkpad" })
  })

  it("donne une adresse canonique sans tri ni filtre", () => {
    const base = lireCriteres({ tri: "prix", page: "2" }, "ecran")
    expect(canonicalListe("/boutique/ecran", base)).toBe("/boutique/ecran?page=2")
    expect(canonicalListe("/boutique/ecran", lireCriteres({ marque: "dell", page: "2" }, "ecran"))).toBe("/boutique/ecran")
    expect(canonicalListe("/boutique/ecran", lireCriteres({}, "ecran"))).toBe("/boutique/ecran")
  })

  it("revient à la page 1 quand un filtre change", () => {
    const c = lireCriteres({ marque: "dell", page: "3" }, "ecran")
    expect(lienListe("/boutique/ecran", c, { tri: "prix" })).toBe("/boutique/ecran?marque=dell&tri=prix")
    expect(lienListe("/boutique/ecran", c, { page: "4" })).toBe("/boutique/ecran?marque=dell&page=4")
  })
})

describe("niveau de gamme dans les critères", () => {
  it("lit un niveau connu, ignore le reste, et le garde dans les liens", () => {
    expect(lireCriteres({ niveau: "premium" }, "portable").niveau).toBe("premium")
    expect(lireCriteres({ niveau: "Premium" }, "portable").niveau).toBeUndefined()
    const c = lireCriteres({ niveau: "performance", marque: "dell" }, "portable")
    expect(lienListe("/boutique/portable", c, { tri: "prix" })).toBe("/boutique/portable?marque=dell&niveau=performance&tri=prix")
    expect(lienListe("/boutique/portable", c, { niveau: null })).toBe("/boutique/portable?marque=dell")
    // Liste filtrée par niveau : pas d'adresse canonique propre.
    expect(canonicalListe("/boutique/portable", lireCriteres({ niveau: "essentiel", page: "2" }, "portable"))).toBe("/boutique/portable")
  })
})

describe("dernierJourPromotion", () => {
  it("affiche le jour qui précède la fin exclue, heure de Paris", () => {
    // 2026-11-30T23:00Z = 1er décembre 0 h à Paris : la promotion court jusqu'au 30 novembre inclus.
    expect(dernierJourPromotion("2026-11-30T23:00:00.000Z")).toBe("30 novembre")
    expect(dernierJourPromotion("2026-07-31T22:00:00.000Z")).toBe("31 juillet")
    expect(dernierJourPromotion(null)).toBeNull()
    expect(dernierJourPromotion("pas une date")).toBeNull()
  })
})

describe("étiquette de réduction", () => {
  const prix = (o: Partial<Parameters<typeof etiquetteReduction>[0]>) => ({ barreHt: 144090, ht: 134090, barreTtc: 172908, pourcentage: 6, typeReduction: null, ...o })
  it("remise en euros : l'économie hors taxes, telle que saisie (100 € → « -100 € HT »)", () => {
    expect(etiquetteReduction(prix({ typeReduction: "montant" }))).toBe("-100 € HT")
    expect(etiquetteReduction(prix({ typeReduction: "montant", ht: 134140 }))).toMatch(/^-99,50\s€ HT$/)
  })
  it("remise en pourcentage, ou API sans le champ : le pourcentage", () => {
    expect(etiquetteReduction(prix({ typeReduction: "pourcentage" }))).toBe("-6 %")
    expect(etiquetteReduction(prix({}))).toBe("-6 %")
  })
  it("sans prix barré : rien", () => {
    expect(etiquetteReduction(prix({ barreTtc: null, typeReduction: "montant" }))).toBeNull()
  })
})
