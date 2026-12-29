import Image from "next/image"
import Link from "next/link"
import { ViewportHero } from "@/components/layout/ViewportHero"
import { Container } from "@/components/layout/Container"
import { Button } from "@/components/ui/Button"
import { Heading, Text } from "@/components/ui/Typography"
import { LigneTelephone } from "@/components/shared/LigneTelephone"
import { SERENITE_HERO as hero, SERENITE_PRIX as prix } from "@/data/serenite"

export function SereniteHero() {
  return (
    <ViewportHero>
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/nos-offres/hero-serenite.jpg"
          alt=""
          fill
          preload
          quality={50}
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-primary/90" />
      </div>

      <Container className="relative z-10 py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl animate-service-hero">
          <Heading
            as="h1"
            emphasis={false}
            className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-[1.1] text-balance drop-shadow-xl"
          >
            <span className="text-white">{hero.titlePart1}</span>{" "}
            <span className="text-secondary-soft">{hero.titlePart2}</span>
          </Heading>

          <Text className="mt-5 text-lg md:text-2xl font-semibold text-secondary-soft">
            {hero.accroche}
          </Text>
          <Text className="mt-3 text-base md:text-lg text-white/85 max-w-2xl leading-relaxed">
            {hero.description}
          </Text>

          <div className="mt-8 inline-flex flex-col rounded-2xl border border-white/20 bg-white/10 px-5 py-3">
            <span className="text-xs font-bold uppercase tracking-widest text-white/70">{prix.mention}</span>
            <span>
              <span className="text-2xl font-black text-white">{prix.montant}</span>{" "}
              <span className="text-sm text-white/70">{prix.unite}</span>
            </span>
            <span className="mt-1 text-xs text-white/70">Hors assistance aux utilisateurs</span>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <Button asChild variant="secondary" size="lg" className="text-white">
              <Link href={hero.ctaPrimary.href}>{hero.ctaPrimary.label}</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/40 text-white hover:bg-white/10">
              <Link href={hero.ctaSecondary.href}>{hero.ctaSecondary.label}</Link>
            </Button>
          </div>

          <LigneTelephone />

          <p className="mt-6 text-sm text-white/60 italic">{hero.baseline}</p>
        </div>
      </Container>
    </ViewportHero>
  )
}
