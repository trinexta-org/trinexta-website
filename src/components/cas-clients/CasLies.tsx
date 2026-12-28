import Image from "next/image"
import Link from "next/link"
import { Heading, Text } from "@/components/ui/Typography"
import type { CasLie } from "@/data/cas-clients"
import { cn } from "@/lib/utils"

/** Cas clients anonymisés qui illustrent un service, même carte que sur /serenite. */
export function CasLies({ cas }: { cas: CasLie[] }) {
  if (!cas.length) return null
  return (
    <div className="space-y-10 md:space-y-12">
      <div className="mx-auto max-w-3xl space-y-3 text-center md:space-y-4">
        <span className="block font-mono text-xs font-bold uppercase tracking-widest text-secondary-strong">Sur le terrain</span>
        <Heading as="h2" className="text-3xl text-primary md:text-4xl">
          {cas.length > 1 ? "Des situations traitées par nos équipes" : "Une situation traitée par nos équipes"}
        </Heading>
      </div>
      <ul className={cn("mx-auto grid gap-5", cas.length > 1 ? "max-w-5xl md:grid-cols-2" : "max-w-xl")}>
        {cas.map((c) => (
          <li key={c.href}>
            <Link
              href={c.href}
              className="group flex h-full flex-col overflow-hidden rounded-3xl border border-primary/10 bg-white shadow-sm transition hover:border-secondary/40 hover:shadow-md"
            >
              <div className="relative aspect-[16/9]">
                <Image src={c.image} alt="" fill sizes="(min-width: 768px) 512px, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="text-xs font-bold uppercase tracking-widest text-secondary-strong">{c.contexte}</span>
                <Heading as="h3" emphasis={false} className="mt-3 text-xl text-primary md:text-2xl">
                  {c.titre}
                </Heading>
                <Text className="mt-3 leading-relaxed text-primary/75">{c.resultat}</Text>
                <span className="mt-auto pt-5 font-bold text-primary underline decoration-secondary underline-offset-4 group-hover:decoration-2">
                  Lire le cas
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
