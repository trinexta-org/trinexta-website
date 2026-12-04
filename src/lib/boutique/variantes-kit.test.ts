import { describe, expect, it } from "vitest"
import { formuleDe, groupesChoix } from "./variantes-kit"
import type { CodeVariante } from "./types"

const v = (code: CodeVariante, memoireGo: number, ecrans: number, formule?: "complet" | "essentiel") => ({ code, memoireGo, ecrans, formule })

describe("sélecteur de configuration d'un kit", () => {
  const gamme = [
    v("16go-1ecran", 16, 1, "complet"),
    v("16go-1ecran-essentiel", 16, 1, "essentiel"),
    v("16go-2ecrans", 16, 2, "complet"),
    v("16go-2ecrans-essentiel", 16, 2, "essentiel"),
    v("32go-1ecran", 32, 1, "complet"),
  ]

  it("un groupe par dimension proposée, la variante voisine garde les autres choix", () => {
    const g = groupesChoix(gamme, gamme[0])
    expect(g.map((x) => x.titre)).toEqual(["Formule", "Mémoire", "Écrans"])
    expect(g[0].options).toEqual([
      { libelle: "Kit complet", code: "16go-1ecran", actif: true },
      { libelle: "PC + écran", code: "16go-1ecran-essentiel", actif: false },
    ])
    expect(g[2].options.find((o) => o.libelle === "2 écrans")?.code).toBe("16go-2ecrans")
  })

  it("configuration absente : la plus proche qui a la valeur choisie", () => {
    const g = groupesChoix(gamme, gamme[3])
    // 32 Go n'existe pas en PC + écran deux écrans : le 32 Go proposé est retenu.
    expect(g.find((x) => x.titre === "Mémoire")?.options.find((o) => o.libelle === "32 Go")?.code).toBe("32go-1ecran")
  })

  it("Pack Entrepreneur (16 Go, un écran) : seul le choix de formule s'affiche ; kit seul : aucun", () => {
    const pack = [v("16go-1ecran", 16, 1, "complet"), v("16go-1ecran-essentiel", 16, 1, "essentiel")]
    expect(groupesChoix(pack, pack[0]).map((x) => x.titre)).toEqual(["Formule"])
    expect(groupesChoix([{ code: "unique" as const, memoireGo: null, ecrans: null }], { code: "unique", memoireGo: null, ecrans: null })).toEqual([])
  })

  it("réponse sans formule : déduite du code", () => {
    expect(formuleDe({ code: "16go-1ecran-essentiel" })).toBe("essentiel")
    expect(formuleDe({ code: "32go-2ecrans" })).toBe("complet")
  })
})
