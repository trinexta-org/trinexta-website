// Types de l'API publique de la boutique (espace client, contrat `docs/api-boutique.md`, ADR EC-0007).
// Ils reprennent le contrat champ par champ : rien de ce qui n'y figure pas n'est supposé.
// Montants : entiers en centimes d'euro.

export const CODES_CATEGORIE = [
  "poste",
  "portable",
  "ecran",
  "peripherique",
  "accessoire",
  "telephonie",
  "reseau",
  "impression",
  "licence",
  "logiciel",
  "kit",
  "autre",
] as const
export type CodeCategorie = (typeof CODES_CATEGORIE)[number]

export function estCodeCategorie(v: string): v is CodeCategorie {
  return (CODES_CATEGORIE as readonly string[]).includes(v)
}

export type Disponibilite = "en stock" | "sur commande"

export type TypeAvantage = "installation_offerte" | "livraison_offerte"

/** Avantage de service en cours : jamais une réduction de prix (aucun prix barré). */
export interface Avantage {
  type: TypeAvantage
  nom: string
  valeurHt: number | null
  valeurTtc: number | null
}

/**
 * Prix tout calculé par l'espace client. `barreHt`, `barreTtc`, `promotion`, `pourcentage`,
 * `finPromotion` et `operation` sont tous null sans réduction réelle : le site affiche alors ht/ttc seuls.
 */
export interface Prix {
  devise: "EUR"
  tauxTva: number
  ht: number
  ttc: number
  /** Prix de référence (plus bas prix des 30 jours avant la réduction). */
  barreHt: number | null
  barreTtc: number | null
  promotion: string | null
  /** Réduction entière, déjà arrondie à l'inférieur. */
  pourcentage: number | null
  /** Fin de la promotion, ISO 8601 UTC, EXCLUE. */
  finPromotion: string | null
  /** Nom de l'opération commerciale (badge), null pour une promotion seule. */
  operation: string | null
  /**
   * Nature de la remise choisie par l'équipe : « montant » s'affiche en euros (économie TTC), « pourcentage » en %.
   * Facultatif : absent d'une ancienne réponse de l'API, on garde le pourcentage.
   */
  typeReduction?: "montant" | "pourcentage" | null
  avantages: Avantage[]
  ecoParticipationHt: number
  ecoParticipationTtc: number
}

export interface ImageArticle {
  miniature: string
  moyenne: string
  grande: string
}

export interface Categorie {
  code: CodeCategorie
  libelle: string
}

export interface Marque {
  code: string
  libelle: string
}

/** Niveau de gamme d'un ordinateur (espace client, src/lib/niveaux-gamme.ts) : calculé ou choisi par l'équipe. */
export const CODES_NIVEAU = ["essentiel", "performance", "premium"] as const
export type CodeNiveau = (typeof CODES_NIVEAU)[number]
export interface Niveau {
  code: CodeNiveau
  libelle: string
  /** Usage conseillé, en clair. */
  pourQui: string
}

export function estCodeNiveau(v: unknown): v is CodeNiveau {
  return typeof v === "string" && (CODES_NIVEAU as readonly string[]).includes(v)
}

/** Fonctions annoncées par l'espace client (GET /capacites, contrat docs/api-boutique.md). */
export interface CapacitesBoutique {
  version: string
  fonctions: string[]
  cotation: { seuilPostes: number; categories: string[]; chemin: string } | null
  niveaux: { codes: string[] } | null
}

export interface ArticleResume {
  slug: string
  /** Nom commercial (Open Icecat : marque, famille, produit), sinon la désignation. */
  nom: string
  /** Désignation technique du fournisseur, coupée à 160 caractères : sous-titre. */
  designation: string | null
  marque: Marque | null
  categorie: Categorie
  /** Ordinateurs seulement ; absent tant que l'API ne le sert pas. */
  niveau?: Niveau | null
  prix: Prix
  disponibilite: Disponibilite
  image: ImageArticle | null
  miseAJour: string
}

export interface Caracteristique {
  groupe: string
  nom: string
  valeur: string
}

export interface Article extends ArticleResume {
  referenceFabricant: string | null
  ean: string | null
  description: string | null
  presentation: string | null
  caracteristiques: Caracteristique[]
  images: ImageArticle[]
  lies: ArticleResume[]
}

export interface Pagination {
  page: number
  parPage: number
  total: number
  pages: number
}

export interface Facettes {
  categories: (Categorie & { nombre: number })[]
  marques: (Marque & { nombre: number })[]
  /** Niveaux des ordinateurs de la catégorie (Essentiel, Performance, Premium) ; absent tant que l'API ne le sert pas. */
  niveaux?: { code: CodeNiveau; libelle: string; nombre: number }[]
  prix: { minHt: number; maxHt: number; minTtc: number; maxTtc: number } | null
}

export interface ReponseCatalogue {
  articles: ArticleResume[]
  pagination: Pagination
  facettes: Facettes
}

/** Kit complet (« 16go-1ecran ») ou formule PC + écran sans accessoire (« 16go-1ecran-essentiel »), ou kit seul. */
export type CodeVariante =
  | "16go-1ecran"
  | "16go-2ecrans"
  | "32go-1ecran"
  | "32go-2ecrans"
  | "16go-1ecran-essentiel"
  | "16go-2ecrans-essentiel"
  | "32go-1ecran-essentiel"
  | "32go-2ecrans-essentiel"
  | "unique"

/** Formule d'une variante : kit complet (poste, écrans, accessoires) ou PC et écrans seuls. null = kit seul. */
export type FormuleKit = "complet" | "essentiel"

export interface VarianteKit {
  code: CodeVariante
  libelle: string
  memoireGo: number | null
  ecrans: number | null
  /** Absent dans les réponses antérieures au 04/12/2026 : lu « complet ». */
  formule?: FormuleKit | null
  nom: string
  prix: Prix
  valeur: { ht: number; ttc: number }
  remisePourcent: number
  disponibilite: Disponibilite
}

export interface LigneKit {
  nom: string
  quantite: number
  offert: boolean
  categorie: Categorie
  slug: string
  image: ImageArticle | null
}

export interface KitResume {
  slug: string
  nom: string
  description: string | null
  aPartirDe: { ht: number; ttc: number }
  miseAJour: string
  variantes: VarianteKit[]
}

export interface Kit extends Omit<KitResume, "variantes"> {
  variantes: (VarianteKit & { composition: LigneKit[] })[]
  aide: {
    memoire: { titre: string; texte: string }[]
    ecrans: string
  } | null
}

export interface ReponseKits {
  kits: KitResume[]
}

export interface ReponsePlan {
  articles: { slug: string; miseAJour: string }[]
  kits: { slug: string; miseAJour: string }[]
}

export const TRIS = ["prix", "-prix", "nouveautes"] as const
export type Tri = (typeof TRIS)[number]

/** Critères de `/catalogue`, tels que validés côté site avant l'appel. */
export interface CriteresCatalogue {
  categorie?: CodeCategorie
  marque?: string
  niveau?: CodeNiveau
  prixMin?: number
  prixMax?: number
  q?: string
  tri?: Tri
  page?: number
  parPage?: number
}

/** Frais de livraison directe par tranche de poids, prix coûtant (GET /livraison, contrat docs/api-boutique.md de l'espace client). */
export interface ReponseLivraison {
  devise: "EUR"
  mode: "directe"
  tranches: { jusquaGrammes: number | null; prixHtCentimes: number }[]
}
