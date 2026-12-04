import type { CodeVariante, FormuleKit, VarianteKit } from "./types"

// Sélecteur de configuration d'un kit (fiche /boutique/kits/[slug]) : un choix par dimension (formule, mémoire,
// écrans), seulement quand la gamme propose plusieurs valeurs. Pur, testé dans variantes-kit.test.ts.

export const LIBELLES_FORMULE: Record<FormuleKit, string> = { complet: "Kit complet", essentiel: "PC + écran" }

type V = Pick<VarianteKit, "code" | "memoireGo" | "ecrans" | "formule">

export const formuleDe = (v: Pick<VarianteKit, "formule" | "code">): FormuleKit => v.formule ?? (v.code.endsWith("-essentiel") ? "essentiel" : "complet")

export type Option = { libelle: string; code: CodeVariante | null; actif: boolean }
export type GroupeChoix = { titre: string; options: Option[] }

/** Variante de même configuration, l'attribut changé ; à défaut, la plus proche qui a cette valeur. null = absente. */
function voisine<T extends V>(variantes: readonly T[], actuelle: T, changement: Partial<{ memoireGo: number; ecrans: number; formule: FormuleKit }>): T | null {
  const cible = { memoireGo: actuelle.memoireGo, ecrans: actuelle.ecrans, formule: formuleDe(actuelle), ...changement }
  const exacte = variantes.find((v) => v.memoireGo === cible.memoireGo && v.ecrans === cible.ecrans && formuleDe(v) === cible.formule)
  if (exacte) return exacte
  return (
    variantes.find(
      (v) =>
        (changement.memoireGo === undefined || v.memoireGo === changement.memoireGo) &&
        (changement.ecrans === undefined || v.ecrans === changement.ecrans) &&
        (changement.formule === undefined || formuleDe(v) === changement.formule),
    ) ?? null
  )
}

/** Groupes du sélecteur ; vide pour un kit sans variante de gamme (mémoire inconnue). */
export function groupesChoix<T extends V>(variantes: readonly T[], actuelle: T): GroupeChoix[] {
  if (actuelle.memoireGo == null || actuelle.ecrans == null) return []
  const uniques = <K>(xs: K[]) => [...new Set(xs)]
  const formules = uniques(variantes.map(formuleDe)).sort((a) => (a === "complet" ? -1 : 1))
  const memoires = uniques(variantes.map((v) => v.memoireGo).filter((m): m is number => m != null)).sort((a, b) => a - b)
  const ecrans = uniques(variantes.map((v) => v.ecrans).filter((e): e is number => e != null)).sort((a, b) => a - b)
  const groupes: GroupeChoix[] = []
  if (formules.length > 1)
    groupes.push({ titre: "Formule", options: formules.map((f) => ({ libelle: LIBELLES_FORMULE[f], code: voisine(variantes, actuelle, { formule: f })?.code ?? null, actif: f === formuleDe(actuelle) })) })
  if (memoires.length > 1)
    groupes.push({ titre: "Mémoire", options: memoires.map((m) => ({ libelle: `${m} Go`, code: voisine(variantes, actuelle, { memoireGo: m })?.code ?? null, actif: m === actuelle.memoireGo })) })
  if (ecrans.length > 1)
    groupes.push({ titre: "Écrans", options: ecrans.map((e) => ({ libelle: `${e} écran${e > 1 ? "s" : ""}`, code: voisine(variantes, actuelle, { ecrans: e })?.code ?? null, actif: e === actuelle.ecrans })) })
  return groupes
}
