import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { Heading } from "@/components/ui/Typography"
import { Reveal } from "@/components/ui/Reveal"
import { CoffeeShield } from "@/components/serenite/CoffeeShield"
import {
  SERENITE_DEVIS_HREF,
  SERENITE_ENGAGEMENTS,
  SERENITE_OFFRE_NOTE,
  SERENITE_PILIERS,
  SERENITE_PRIX,
} from "@/data/serenite"

function Check({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <polyline points="5 12.5 10 17.5 19 7" />
    </svg>
  )
}

// Carte de l'offre unique : prix de départ et conditions dans le même bloc, piliers, engagements.
export function SereniteOffres() {
  return (
    <div className="space-y-6">
      <Reveal>
        <article
          id="offre"
          className="relative scroll-mt-32 overflow-hidden rounded-[2rem] border border-primary bg-primary p-6 md:p-10 lg:p-12 shadow-2xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <span className="inline-flex rounded-full bg-white px-3 py-1 text-xs font-black uppercase tracking-widest text-primary">
                  Offre unique
                </span>
                <Heading as="h3" emphasis={false} className="text-3xl md:text-4xl text-white">
                  TRINEXTA Sérénité
                </Heading>
              </div>
              <div aria-hidden="true" className="hidden sm:flex size-20 shrink-0 items-center justify-center rounded-full bg-white/10">
                <CoffeeShield className="w-14" />
              </div>
            </div>

            <div>
              <span className="block text-sm font-bold uppercase tracking-widest text-secondary-soft">{SERENITE_PRIX.mention}</span>
              <span className="text-5xl md:text-6xl font-black text-white">{SERENITE_PRIX.montant}</span>{" "}
              <span className="text-base text-white/70">{SERENITE_PRIX.unite}</span>
              <p className="mt-3 text-base leading-relaxed text-white/85">{SERENITE_PRIX.conditions}</p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/15 pt-6">
              {SERENITE_ENGAGEMENTS.map((e) => (
                <li key={e.title} className="rounded-2xl bg-white/10 p-4">
                  <p className="font-bold text-white">{e.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-white/75">{e.desc}</p>
                </li>
              ))}
            </ul>

            <Button asChild variant="secondary" size="lg" className="mt-auto w-full text-white">
              <Link href={SERENITE_DEVIS_HREF}>Demander ma proposition Sérénité</Link>
            </Button>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SERENITE_PILIERS.map((p) => (
              <div key={p.title} className="space-y-3">
                <p className="text-xs font-mono font-bold uppercase tracking-widest text-secondary-soft">{p.num}</p>
                <h4 className="text-xl font-bold text-white">{p.title}</h4>
                <ul className="space-y-2">
                  {p.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm text-white/85">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary-soft" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </article>
      </Reveal>
      <p className="text-sm text-primary/70 text-center max-w-3xl mx-auto">{SERENITE_OFFRE_NOTE}</p>
    </div>
  )
}
