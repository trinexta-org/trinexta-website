import type { Metadata } from "next"
import { ServicePage } from "@/components/services/ServicePage"
import { getServiceData } from "@/data/services"

const TITLE =
  "Prestataire Microsoft 365 en Essonne"
const DESCRIPTION =
  "Outlook, Teams, comptes et fichiers partagés : migration, sécurité et gestion de Microsoft 365 pour les TPE et PME. État des lieux de vos licences offert."

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: "/microsoft-365",
  },
  openGraph: {
    title: `${TITLE} | TRINEXTA`,
    description: DESCRIPTION,
    url: "/microsoft-365",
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

export default async function Microsoft365Page() {
  const data = await getServiceData("microsoft-365")
  return <ServicePage {...data} />
}
