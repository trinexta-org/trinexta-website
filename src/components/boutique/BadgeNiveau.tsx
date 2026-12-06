import type { Niveau } from "@/lib/boutique/types"
import { cn } from "@/lib/utils"

/** Niveau de gamme d'un ordinateur : Essentiel (contour), Performance (bleu), Premium (marine). */
export function BadgeNiveau({ niveau, className }: { niveau: Niveau; className?: string }) {
  return (
    <span
      title={niveau.pourQui}
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-bold uppercase tracking-[0.12em]",
        niveau.code === "essentiel" && "border border-secondary-strong text-secondary-strong",
        niveau.code === "performance" && "bg-secondary-strong text-white",
        niveau.code === "premium" && "bg-primary text-white",
        className,
      )}
    >
      {niveau.libelle}
    </span>
  )
}
