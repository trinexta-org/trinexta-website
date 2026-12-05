import { describe, expect, it } from "vitest"
import { conditionsLivraison, livraisonMinimumHt, reponseLivraison, tranchesLivraison } from "./livraison"
import type { ReponseLivraison } from "./types"

const grille: ReponseLivraison = {
  devise: "EUR",
  mode: "directe",
  tranches: [
    { jusquaGrammes: 10_000, prixHtCentimes: 2190 },
    { jusquaGrammes: 25_000, prixHtCentimes: 3100 },
    { jusquaGrammes: null, prixHtCentimes: 3500 },
  ],
}

describe("frais de livraison affichés", () => {
  it("minimum = première tranche", () => {
    expect(livraisonMinimumHt(grille)).toBe(2190)
    expect(livraisonMinimumHt({ ...grille, tranches: [] })).toBeNull()
  })
  it("tranches lisibles, HT et TTC", () => {
    const t = tranchesLivraison(grille)
    expect(t[0].poids).toBe("Jusqu'à 10 kg")
    expect(t[1].poids).toBe("10 à 25 kg")
    expect(t[2].poids).toBe("Au-delà de 25 kg")
    expect(t[0].ht.replace(/\s/g, " ")).toBe("21,90 €")
    expect(t[0].ttc.replace(/\s/g, " ")).toBe("26,28 €")
  })
  it("réponse de la question fréquente : une fois par commande, montant exact avant le paiement", () => {
    const r = reponseLivraison(grille)
    expect(r).toContain("une seule fois par commande")
    expect(r).toContain("Jusqu'à 10 kg")
    expect(r).toContain("avant le paiement")
  })
})

describe("minimum de commande et seuil de livraison (API du 06/12/2026)", () => {
  const avecSeuil: ReponseLivraison = {
    ...grille,
    tranches: [
      { jusquaGrammes: 10_000, prixHtCentimes: 2190, prixAuSeuilHtCentimes: 990 },
      { jusquaGrammes: null, prixHtCentimes: 3100, prixAuSeuilHtCentimes: 1900 },
    ],
    commandeMinimumHtCentimes: 5000,
    seuilLivraisonHtCentimes: 15000,
  }
  it("conditions lues dans l'API, null avec une API antérieure", () => {
    expect(conditionsLivraison(avecSeuil)).toEqual({ minimumCommande: 5000, seuil: 15000, sousSeuil: 2190, auSeuil: 990 })
    expect(conditionsLivraison(grille)).toBeNull()
  })
  it("la question fréquente annonce le seuil et le minimum", () => {
    const r = reponseLivraison(avecSeuil).replace(/\s/g, " ")
    expect(r).toContain("À partir de 150,00 € HT de produits")
    expect(r).toContain("9,90 € HT")
    expect(r).toContain("Minimum de commande : 50,00 € HT")
    expect(reponseLivraison(grille)).not.toContain("Minimum de commande")
  })
})
