import { TRINEXTA_CONTACT } from "@/data/contact-trinexta"
import { cn } from "@/lib/utils"

/** Appel direct sous le bouton principal d'un hero sombre : second chemin de contact, sans bouton concurrent. */
export function LigneTelephone({ className }: { className?: string }) {
  return (
    <p className={cn("mt-5 text-sm md:text-base text-white/80", className)}>
      Ou appelez le{" "}
      <a
        href={TRINEXTA_CONTACT.telephoneHref}
        className="whitespace-nowrap font-bold text-white underline underline-offset-4 hover:text-secondary-soft"
      >
        {TRINEXTA_CONTACT.telephone}
      </a>
      , {TRINEXTA_CONTACT.horaires}.
    </p>
  )
}
