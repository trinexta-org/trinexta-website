import { PRODUCTION_URL } from "@/lib/site"
import { PORTRAIT_GRAND_PARIS_SUD } from "@/data/presse"
import { ACCUEIL_ADRESSE, ACCUEIL_FAITS, ACCUEIL_FAQ, ACCUEIL_IDENTITE } from "@/data/accueil"
import { PIED_MARQUES, PIED_RESSOURCES, PIED_SERVICES } from "@/data/footer"
import { DIAGNOSTIC_LIEN } from "@/data/diagnostic"
import { caseClients } from "@/data/cas-clients"
import { BOUTIQUE_LIEN } from "@/data/boutique"
import { boutiqueVisible } from "@/data/boutique/ouverture"
import { SERENITE_DEFINITION_SANS_PRIX, SERENITE_EN_OPTION, SERENITE_PILIERS } from "@/data/serenite"

// llms.txt : résumé du site pour les assistants IA (format proposé sur llmstxt.org),
// généré depuis les mêmes données que les pages pour rester cohérent.
export const dynamic = "force-static"

export function GET() {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? PRODUCTION_URL).replace(/\/+$/, "")
  const lien = (l: { name: string; href: string; desc?: string }) =>
    `- [${l.name}](${l.href.startsWith("http") ? l.href : base + l.href})${l.desc ? ` : ${l.desc}` : ""}`
  const lignes = [
    "# TRINEXTA",
    "",
    `> ${ACCUEIL_IDENTITE}`,
    "",
    "TRINEXTA est une marque de TrusTech IT Support SASU. Baseline : « L'humain avant les tickets. »",
    "",
    ...ACCUEIL_FAITS.map((f) => `- ${f.label} : ${f.valeur}`),
    `- Adresse : ${ACCUEIL_ADRESSE.lieu}, ${ACCUEIL_ADRESSE.rue}, ${ACCUEIL_ADRESSE.ville}, France`,
    `- Téléphone : ${ACCUEIL_ADRESSE.telephone}`,
    `- E-mail : ${ACCUEIL_ADRESSE.email}`,
    "",
    "## Offre Sérénité",
    "",
    `Une offre unique d'infogérance, facturée par poste et par mois : ${SERENITE_DEFINITION_SANS_PRIX} Engagement de 12 mois, préavis de 2 mois. Montant de départ et conditions : ${base}/serenite`,
    "",
    ...SERENITE_PILIERS.map((p) => `- ${p.title} : ${p.inclusions.join(", ")}`),
    `- En option : ${SERENITE_EN_OPTION.join(" ; ")}`,
    "",
    "## Offres et services",
    "",
    ...PIED_SERVICES.map(lien),
    "",
    ...(boutiqueVisible ? ["## Boutique de matériel professionnel", "", lien(BOUTIQUE_LIEN), ""] : []),
    "## Cas clients (anonymisés)",
    "",
    ...caseClients.map((c) => lien({ name: c.seoTitle ?? c.title, href: `/cas-clients/${c.slug}`, desc: c.cardResult })),
    "",
    "## On parle de TRINEXTA",
    "",
    lien({ name: PORTRAIT_GRAND_PARIS_SUD.titre, href: PORTRAIT_GRAND_PARIS_SUD.url, desc: `${PORTRAIT_GRAND_PARIS_SUD.resume} Publié par ${PORTRAIT_GRAND_PARIS_SUD.media}.` }),
    "",
    "## Outils gratuits",
    "",
    lien(DIAGNOSTIC_LIEN),
    "",
    "## Ressources",
    "",
    ...PIED_RESSOURCES.map(lien),
    "",
    "## Autres activités de TRINEXTA",
    "",
    ...PIED_MARQUES.map(lien),
    "",
    "## Questions fréquentes",
    "",
    ...ACCUEIL_FAQ.flatMap((q) => [`### ${q.question}`, "", q.answer, ""]),
  ]
  return new Response(lignes.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
