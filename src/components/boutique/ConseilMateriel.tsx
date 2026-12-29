import Link from "next/link"
import { Button } from "@/components/ui/Button"
import { TRINEXTA_CONTACT } from "@/data/contact-trinexta"

/** Aide au choix avant l'achat : titre, texte et demande de conseil par le formulaire (besoin « matériel »). */
export function ConseilMateriel({ titre, paragraphes, cta }: { titre: string; paragraphes: readonly string[]; cta: string }) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-border bg-white p-6 md:p-8">
      <h2 className="text-2xl font-black text-primary">{titre}</h2>
      {paragraphes.map((p) => (
        <p key={p} className="max-w-4xl leading-relaxed text-muted-foreground">
          {p}
        </p>
      ))}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button asChild variant="secondary" size="lg" className="text-white">
          <Link href="/contact?besoin=materiel#formulaire">{cta}</Link>
        </Button>
        <a href={TRINEXTA_CONTACT.telephoneHref} className="font-bold text-primary underline decoration-secondary underline-offset-4">
          {TRINEXTA_CONTACT.telephone}
        </a>
      </div>
    </div>
  )
}
