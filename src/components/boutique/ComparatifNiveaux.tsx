import Link from "next/link"
import { COMPARATIF_NIVEAUX } from "@/data/boutique"
import { lienListe } from "@/lib/boutique/format"
import type { CriteresCatalogue, Facettes } from "@/lib/boutique/types"
import { cn } from "@/lib/utils"

/**
 * Comparatif des trois niveaux de gamme, en tête des pages Portables et Postes fixes : usage conseillé, repères
 * techniques, lien vers les ordinateurs de chaque niveau (avec leur nombre quand l'API le donne).
 */
export function ComparatifNiveaux({ chemin, criteres, facettes }: { chemin: string; criteres: CriteresCatalogue; facettes: Facettes }) {
  const nombre = (code: string) => facettes.niveaux?.find((n) => n.code === code)?.nombre
  return (
    <section aria-labelledby="comparatif-niveaux" className="flex flex-col gap-6">
      <div className="flex max-w-3xl flex-col gap-2">
        <h2 id="comparatif-niveaux" className="text-2xl font-black text-primary md:text-3xl">
          {COMPARATIF_NIVEAUX.titre}
        </h2>
        <p className="leading-relaxed text-muted-foreground">{COMPARATIF_NIVEAUX.intro}</p>
      </div>
      <ul className="grid gap-4 md:grid-cols-3">
        {COMPARATIF_NIVEAUX.niveaux.map((n) => {
          const actif = criteres.niveau === n.code
          const total = nombre(n.code)
          return (
            <li key={n.code}>
              <Link
                href={lienListe(chemin, criteres, { niveau: actif ? null : n.code })}
                aria-current={actif ? "true" : undefined}
                rel="nofollow"
                className={cn(
                  "flex h-full flex-col gap-3 rounded-2xl border bg-white p-5 transition-shadow hover:shadow-md",
                  actif ? "border-2 border-primary" : "border-border",
                )}
              >
                <span className="flex items-center justify-between gap-3">
                  <span className="text-lg font-black text-primary">{n.libelle}</span>
                  {total !== undefined && <span className="text-sm text-muted-foreground">{total} modèle{total > 1 ? "s" : ""}</span>}
                </span>
                <span className="text-sm font-semibold leading-relaxed text-primary">{n.pourQui}</span>
                <span className="text-sm leading-relaxed text-muted-foreground">{n.repere}</span>
                <span className="mt-auto text-sm font-bold text-secondary-strong underline underline-offset-4">
                  {actif ? "Voir tous les niveaux" : `Voir le niveau ${n.libelle}`}
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
      <p className="text-sm text-muted-foreground">
        {COMPARATIF_NIVEAUX.conseil}{" "}
        <Link href="/contact?besoin=materiel#formulaire" className="font-semibold text-secondary-strong underline underline-offset-4">
          Demander conseil
        </Link>
      </p>
    </section>
  )
}
