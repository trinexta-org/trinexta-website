import { Heading } from "@/components/ui/Typography"
import { Reveal } from "@/components/ui/Reveal"
import { SERENITE_EN_OPTION, SERENITE_SOCLE } from "@/data/serenite"

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <polyline points="5 12.5 10 17.5 19 7" />
    </svg>
  )
}

function PlusIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true" className={className}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  )
}

// Ce que contient le socle et ce qui s'ajoute en option (remplace l'ancien comparatif de formules).
export function SereniteComparatif() {
  return (
    <Reveal>
      <div id="comparatif" className="space-y-6 scroll-mt-32">
        <Heading as="h3" emphasis={false} className="text-center text-primary">
          Inclus dans le socle, ou en option
        </Heading>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="rounded-2xl border border-secondary/20 bg-surface-strong p-6 md:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-primary mb-4">Inclus dans le socle</p>
            <ul className="space-y-3">
              {SERENITE_SOCLE.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-primary">
                  <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-strong" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-secondary/20 bg-background p-6 md:p-8">
            <p className="text-sm font-bold uppercase tracking-wider text-primary mb-4">En option, selon vos besoins</p>
            <ul className="space-y-3">
              {SERENITE_EN_OPTION.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-primary/85">
                  <PlusIcon className="mt-0.5 h-5 w-5 shrink-0 text-secondary-strong" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  )
}
