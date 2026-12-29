import type { Article } from "./types"

// Nom, title et meta description d'une fiche produit, construits seulement avec les données de l'API : deux
// configurations d'un même modèle (processeur, mémoire, stockage) ne portent plus le même titre. Une valeur absente
// ou contredite par la désignation du fournisseur n'est pas affichée ; à défaut, la référence fabricant distingue.

type Fiche = Pick<Article, "nom" | "designation" | "marque" | "categorie" | "referenceFabricant" | "caracteristiques">

const ORDINATEURS = ["portable", "poste"]
/** Mentions commerciales retirées du title seulement (elles restent dans le H1). */
const MENTIONS = /\s*(?:\bNext Gen\b|\bAI PC\b|\bWolf Pro Security Edition\b|\bCopilot\+ PC\b)/gi

const espaces = (t: string) => t.replace(/\s+/g, " ").trim()

function valeur(f: Fiche, nom: string): string | null {
  return f.caracteristiques.find((c) => c.nom.trim().toLowerCase() === nom.toLowerCase())?.valeur.trim() || null
}

/** Nom affiché. Le fournisseur nomme parfois un portable « HP Écran E0EZ1ET » : la désignation ou la catégorie corrige. */
export function nomProduit(f: Fiche): string {
  const marque = f.marque?.libelle
  let nom = espaces(f.nom)
  if (marque && !nom.toLowerCase().startsWith(marque.toLowerCase())) nom = `${marque} ${nom}`
  if (!marque || !ORDINATEURS.includes(f.categorie.code)) return nom
  const generique = nom.slice(marque.length).match(/^ (Écran|Ordinateur portable|Ordinateur) ([A-Z0-9]+)$/)
  if (!generique) return nom
  const premier = f.designation?.split("·")[0].trim()
  if (premier && f.designation?.includes("·") && premier.toLowerCase().startsWith(`${marque.toLowerCase()} `)) return premier
  return generique[1] === "Écran" ? `${marque} ${f.categorie.libelle} ${generique[2]}` : nom
}

/** « Core Ultra 5 325 ». Le modèle n'est repris que si la désignation du fournisseur le confirme. */
function processeur(f: Fiche): string | null {
  const famille = valeur(f, "Famille de processeur")
  if (!famille) return null
  const modele = valeur(f, "Modèle de processeur")?.replace(/^i\d-/i, "").replace(/^PRO /i, "")
  const court = espaces(famille.replace(/[®™]/g, "").replace(/^(Intel|AMD)\s+/i, ""))
  return modele && f.designation?.includes(modele) ? `${court} ${modele}` : court
}

function taillePouces(f: Fiche): string | null {
  const m = valeur(f, "Taille de l'écran")?.match(/\((\d+(?:[.,]\d+)?)\s*"\)/)
  return m ? `${m[1].replace(".", ",")} pouces` : null
}

/** Configuration d'un ordinateur : processeur, mémoire, stockage. Vide pour les autres produits. */
export function configuration(f: Fiche): string[] {
  if (!ORDINATEURS.includes(f.categorie.code)) return []
  return [processeur(f), valeur(f, "Mémoire interne"), valeur(f, "Capacité totale de stockage")].filter((v): v is string => Boolean(v))
}

/** Nom et configuration, pour les données structurées et l'image de partage. */
export function nomComplet(f: Fiche): string {
  return [nomProduit(f), ...configuration(f)].join(", ")
}

const nomCourt = (f: Fiche) => espaces(nomProduit(f).replace(MENTIONS, "")).replace(/(\d+) inch\b/i, "$1 pouces")

/** Fréquence d'un écran, tue si la désignation du fournisseur en annonce une autre. */
function frequence(f: Fiche, texte: string | null): string | null {
  const hz = valeur(f, "Taux de d'actualisation maximal")
  const annoncee = `${f.designation ?? ""} ${texte ?? ""}`.match(/@\s*(\d+)\s*Hz/)?.[1]
  return annoncee && hz && !hz.startsWith(`${annoncee} `) ? null : hz
}

/** Title sans la marque TRINEXTA (ajoutée par titreArticle quand la longueur le permet). */
export function titreProduit(f: Fiche): string {
  const court = nomCourt(f)
  if (ORDINATEURS.includes(f.categorie.code)) {
    const config = configuration(f)
    if (config.length) return processeur(f) ? `${court} ${config.join(", ")}` : `${court}, ${config.join(", ")}`
    return f.referenceFabricant && !court.includes(f.referenceFabricant) ? `${court}, réf. ${f.referenceFabricant}` : court
  }
  if (f.categorie.code === "ecran") {
    const taille = /pouces/i.test(court) ? null : taillePouces(f)
    const definition = /HD\b/.test(court) ? null : valeur(f, "Type HD")
    const detail = [taille, definition].filter(Boolean).join(" ")
    if (detail) return `${court}, ${/écran/i.test(court) ? "" : "écran "}${detail}`
  }
  return court
}

export function couper(texte: string, max: number): string {
  const t = espaces(texte)
  return t.length <= max ? t : `${t.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[\s,.:;-]+$/, "")}…`
}

/** Meta description : le modèle d'abord, puis ce qui le distingue. Aucun prix ni délai. */
export function descriptionProduit(f: Fiche, texte: string | null, max = 155): string {
  const nom = nomCourt(f)
  const installable = [...ORDINATEURS, "ecran", "impression", "reseau", "telephonie"].includes(f.categorie.code)
  const suite = installable ? "Prix HT et TTC, installation possible par TRINEXTA." : "Prix HT et TTC, matériel professionnel, conseil par TRINEXTA à Évry."
  const ref = f.referenceFabricant ? ` Réf. ${f.referenceFabricant.split("#")[0]}.` : ""
  let details: (string | null)[] = []
  if (ORDINATEURS.includes(f.categorie.code)) {
    const memoire = valeur(f, "Mémoire interne")
    const stockage = valeur(f, "Capacité totale de stockage")
    const os = /\b(?:Win(?:dows)? 11 Pro|W11P)\b/i.test(f.designation ?? "") ? "Windows 11 Pro" : null
    details = [processeur(f), memoire && `${memoire} de mémoire`, stockage && `${stockage} de stockage`, os]
  } else if (f.categorie.code === "ecran") {
    const dalle = valeur(f, "Type de panneau")
    const taille = taillePouces(f)
    details = [taille && `écran ${taille}`, valeur(f, "Type HD"), dalle && `dalle ${dalle}`, frequence(f, texte)]
  }
  const liste = details.filter(Boolean).join(", ")
  if (liste) return couper(`${nom} : ${liste}.${ref} ${suite}`, max)
  if (!texte) return couper(`${nom}.${ref} ${suite}`, max)
  const propre = espaces(texte)
  const complet = propre.toLowerCase().includes(nom.toLowerCase()) ? propre : `${nom} : ${propre}`
  return couper(complet.length < 90 ? `${complet.replace(/\.$/, "")}.${ref} ${suite}` : complet, max)
}
