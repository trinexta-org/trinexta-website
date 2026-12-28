import { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHero } from "@/components/layout/PageHero"
import { Container } from "@/components/layout/Container"
import { FinalCTA } from "@/components/FinalCTA"
import { Heading, Text } from "@/components/ui/Typography"
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd"
import { WaveDivider } from "@/components/ui/WaveDivider"
import { GridCards } from "@/components/layout/GridCards"
import { CANDIDATURE_ETAPES, METIERS } from "@/data/nous-rejoindre"

const TITLE = "Nous rejoindre : métiers de l'informatique"
const DESCRIPTION =
  "Techniciens et ingénieurs informatiques en Île-de-France : les métiers que nous recherchons et comment candidater auprès de TRINEXTA avec Talentero."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/nous-rejoindre",
  },
  openGraph: {
    title: `${TITLE} | TRINEXTA`,
    description: DESCRIPTION,
    url: "/nous-rejoindre",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} | TRINEXTA`,
    description: DESCRIPTION,
    images: ["/images/og-default.png"],
  },
}

export default function NousRejoindrePage() {
  return (
    <main className="bg-surface min-h-screen relative text-primary">
      <BreadcrumbJsonLd 
        items={[
          { name: "Accueil", url: "/" },
          { name: "Nous rejoindre", url: "/nous-rejoindre" }
        ]} 
      />
      <PageHero 
        title="Nous rejoindre" 
        imageSrc="/images/nous-rejoindre/heroNousRejoindre.webp" 
      />
      <WaveDivider from="primary" to="surface" amplitude="ample" crossing={1} />
      <Container className="py-20 md:py-32">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <span className="text-secondary-strong font-mono text-xs tracking-widest uppercase">
              Pourquoi nous rejoindre
            </span>
            <Heading as="h2" className="text-3xl md:text-5xl font-black leading-tight text-primary">
              Votre expertise mérite le bon environnement
            </Heading>
            
            <div className="space-y-6 text-primary/70 text-base md:text-lg leading-relaxed">
              <Text>
                Vous cherchez un cadre où votre maîtrise technique fait la différence. Chez TRINEXTA, nous recrutons des techniciens et ingénieurs passionnés par le support et l&apos;infrastructure. 
              </Text>
              <Text>
                Nous vous confions des missions concrètes auprès de clients exigeants. Vous installez, configurez et maintenez des parcs informatiques réels. Nous écartons le micro-management pour privilégier l&apos;autonomie et la responsabilité.
              </Text>
              <Text>
                Pas de jargon marketing, pas de réunions inutiles. Vous disposez des bons outils pour travailler, d&apos;un salaire en adéquation avec votre valeur et d&apos;une équipe solide sur laquelle vous appuyer en cas de blocage technique.
              </Text>
            </div>
          </div>

          <div className="relative w-full aspect-video md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl mt-8 xl:mt-0">
            <Image 
              src="/images/nous-rejoindre/join-us.webp"
              alt="Un technicien support informatique chez Trinexta" 
              fill 
              sizes="(max-width: 1280px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent pointer-events-none" />
          </div>

        </div>

        <section className="mt-20 md:mt-28">
          <Heading as="h2" className="text-3xl md:text-4xl text-primary">
            Les métiers que nous recherchons
          </Heading>
          <Text className="mt-4 max-w-3xl text-primary/70 text-base md:text-lg leading-relaxed">
            Les postes ouverts changent au fil des missions. Voici les profils avec lesquels nous travaillons, sur site chez nos clients ou en renfort de leur équipe informatique.
          </Text>
          <GridCards columns={2} className="mt-10">
            {METIERS.map((m) => (
              <div key={m.titre} className="h-full rounded-2xl border border-border bg-background p-6">
                <Heading as="h3" emphasis={false} className="text-xl text-primary">{m.titre}</Heading>
                <Text className="mt-2 text-primary/70 leading-relaxed">{m.texte}</Text>
              </div>
            ))}
          </GridCards>
        </section>

        <section className="mt-20 md:mt-28">
          <Heading as="h2" className="text-3xl md:text-4xl text-primary">
            Comment candidater
          </Heading>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {CANDIDATURE_ETAPES.map((e, i) => (
              <li key={e.titre} className="rounded-2xl border border-border bg-background p-6">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-secondary-strong">Étape {i + 1}</span>
                <Heading as="h3" emphasis={false} className="mt-2 text-xl text-primary">{e.titre}</Heading>
                <Text className="mt-2 text-primary/70 leading-relaxed">{e.texte}</Text>
              </li>
            ))}
          </ol>
          <Text className="mt-8 text-primary/70 text-base md:text-lg leading-relaxed">
            Vous êtes une entreprise et vous cherchez un renfort ? Voyez notre page{" "}
            <Link href="/technicien-sous-regie" className="font-bold text-primary underline decoration-secondary underline-offset-4">
              technicien informatique en régie
            </Link>
            . Pour mieux nous connaître :{" "}
            <Link href="/a-propos" className="font-bold text-primary underline decoration-secondary underline-offset-4">
              qui est TRINEXTA
            </Link>
            .
          </Text>
        </section>
      </Container>

      <FinalCTA 
        line1="PRÊT À DONNER"
        line2="UN NOUVEL ÉLAN"
        line3="À VOTRE CARRIÈRE ?"
        description="Rejoignez une équipe où votre expertise technique est reconnue, stimulée et valorisée au quotidien."
        ctaLabel="Voir les offres sur Talentero"
        ctaHref="https://talentero.fr"
      />
    </main>
  )
}