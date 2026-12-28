import { describe, expect, it } from "vitest"
import { configuration, descriptionProduit, nomComplet, nomProduit, titreProduit } from "./identite"
import type { CodeCategorie } from "./types"

type Fiche = Parameters<typeof titreProduit>[0]

/** Fiches reprises du catalogue en ligne (décembre 2026). */
function fiche(marque: string, nom: string, ref: string, designation: string, code: CodeCategorie, c: Record<string, string>): Fiche {
  return {
    nom,
    designation,
    referenceFabricant: ref,
    marque: { code: marque.toLowerCase(), libelle: marque },
    categorie: { code, libelle: code === "ecran" ? "Écran" : "Ordinateur portable" },
    caracteristiques: Object.entries(c).map(([n, valeur]) => ({ groupe: "", nom: n, valeur })),
  }
}
const pc = (famille: string, modele: string, ram: string, ssd: string) => ({
  "Famille de processeur": famille,
  "Modèle de processeur": modele,
  "Mémoire interne": ram,
  "Capacité totale de stockage": ssd,
})
const ELITEBOOK = "HP EliteBook X G2i 14 inch Next Gen AI PC Wolf Pro Security Edition"

describe("titres des fiches produits", () => {
  it("distingue les configurations d'un même modèle", () => {
    const a = fiche("Dell", "Dell Pro PB14250", "MC7VK", "Copilot+ PC - Intel Core Ultra 5 - 236V / jusqu'à 4.7 GHz - Win 11 Pro", "portable", pc("Intel Core Ultra 5", "236V", "16 Go", "512 Go"))
    const b = fiche("Dell", "Dell Pro PB14250", "YF65Y", "Portable Dell – Core Ultra 7, 32 Go, SSD 512 Go", "portable", pc("Intel Core Ultra 7", "268V", "32 Go", "512 Go"))
    expect(titreProduit(a)).toBe("Dell Pro PB14250 Core Ultra 5 236V, 16 Go, 512 Go")
    // Modèle absent de la désignation du fournisseur : seule la famille est affichée.
    expect(titreProduit(b)).toBe("Dell Pro PB14250 Core Ultra 7, 32 Go, 512 Go")
    expect(descriptionProduit(a, null)).not.toBe(descriptionProduit(b, null))
  })

  it("allège les mentions commerciales du title, les garde dans le nom affiché", () => {
    const a = fiche("HP", ELITEBOOK, "DM8Y8ET#ABF", "Copilot+ PC - Intel Core Ultra 5 - 325 / jusqu'à 4.5 GHz", "portable", pc("Intel Core Ultra 5", "325", "32 Go", "512 Go"))
    expect(titreProduit(a)).toBe("HP EliteBook X G2i 14 pouces Core Ultra 5 325, 32 Go, 512 Go")
    expect(nomComplet(a)).toBe(`${ELITEBOOK}, Core Ultra 5 325, 32 Go, 512 Go`)
  })

  it("corrige un portable nommé « Écran » par le fournisseur", () => {
    const c = pc("Intel Core 7", "350", "32 Go", "512 Go")
    expect(nomProduit(fiche("HP", "HP Écran E0EZ1ET", "E0EZ1ET#ABF", "HP EliteBook 6 G2i · 14\" · Core 7 · 32 Go", "portable", c))).toBe("HP EliteBook 6 G2i")
    expect(nomProduit(fiche("HP", "HP Écran E0EZ1ET", "E0EZ1ET#ABF", "AI PC - Core 7", "portable", c))).toBe("HP Ordinateur portable E0EZ1ET")
  })

  it("n'invente rien : valeur contredite ou absente non affichée, référence en dernier recours", () => {
    expect(configuration(fiche("HP", "HP Ordinateur portable E0EX3ET", "E0EX3ET#ABF", "AMD Ryzen 5 - 220", "portable", pc("AMD Ryzen™ 5", "230", "16 Go", "512 Go")))).toEqual(["Ryzen 5", "16 Go", "512 Go"])
    expect(titreProduit(fiche("Lenovo", "Lenovo ThinkPad E14", "21M7001AFR", "Portable", "portable", {}))).toBe("Lenovo ThinkPad E14, réf. 21M7001AFR")
  })

  it("complète un écran sans taille, sans répéter celle du nom", () => {
    const c = { "Taille de l'écran": "60,5 cm (23.8\")", "Type HD": "Full HD", "Type de panneau": "IPS", "Taux de d'actualisation maximal": "100 Hz" }
    expect(titreProduit(fiche("Dell", "Dell Pro P P2426HE", "P2426HE", "", "ecran", c))).toBe("Dell Pro P P2426HE, écran 23,8 pouces Full HD")
    const pu = fiche("HP", "HP Écran FHD USB-C 23,8 pouces Series 5 Pro - 524pu", "9D9V7AA#ABB", "", "ecran", c)
    expect(titreProduit(pu)).toBe("HP Écran FHD USB-C 23,8 pouces Series 5 Pro - 524pu")
    expect(descriptionProduit(pu, null)).toContain("524pu")
    expect(descriptionProduit(pu, null).length).toBeLessThanOrEqual(155)
  })
})
