import { Section } from "@/components/layout/Section"
import { Button } from "@/components/ui/Button"
import { FadeIn } from "@/components/ui/FadeIn"
import { Heading, Text } from "@/components/ui/Typography"
import { PORTRAIT_GRAND_PARIS_SUD, PRESSE_SECTION } from "@/data/presse"

/** Portrait de TRINEXTA publié par Grand Paris Sud, avec les reconnaissances citées dans l'article. */
export function OnParleDeNous() {
  return (
    <Section id="on-parle-de-nous" className="bg-surface py-12 md:py-20 lg:py-24">
      <FadeIn
        direction="up"
        className="grid grid-cols-1 lg:grid-cols-5 gap-10 lg:gap-16 rounded-3xl bg-primary p-6 sm:p-10 lg:p-14 shadow-2xl"
      >
        <div className="lg:col-span-3 flex flex-col items-start gap-5">
          <Text className="text-secondary-soft text-sm font-bold tracking-[0.2em]">{PRESSE_SECTION.surtitle}</Text>
          <Heading as="h2" className="!text-white text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-balance">
            {PRESSE_SECTION.title}
          </Heading>
          {PRESSE_SECTION.paragraphes.map((paragraphe) => (
            <Text key={paragraphe} className="text-white/85 text-base md:text-lg leading-relaxed">
              {paragraphe}
            </Text>
          ))}
          <Button asChild variant="secondary" className="mt-3 text-center">
            <a href={PORTRAIT_GRAND_PARIS_SUD.url} target="_blank" rel="noopener">
              {PRESSE_SECTION.ctaLabel}
              <span className="sr-only"> (nouvel onglet)</span>
            </a>
          </Button>
        </div>

        <ul className="lg:col-span-2 flex flex-col justify-center divide-y divide-white/15">
          {PRESSE_SECTION.reperes.map((repere) => (
            <li key={repere.titre} className="py-5 first:pt-0 last:pb-0">
              <p className="text-white text-lg md:text-xl font-bold">{repere.titre}</p>
              <p className="mt-1 text-white/75 text-sm md:text-base leading-relaxed">{repere.texte}</p>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  )
}
