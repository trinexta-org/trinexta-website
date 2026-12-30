import type { Metadata } from "next"
import { ServicePage } from "@/components/services/ServicePage"
import { supportInformatiqueData } from "@/data/services/support-informatique"

export const metadata: Metadata = {
  title: "Dépannage et support informatique à Évry",
  description: "Ordinateur en panne, messagerie bloquée ? Dépannage informatique pour les entreprises à Évry et en Essonne, à distance ou sur site, avec ou sans contrat.",
  alternates: {
    canonical: "/support-informatique",
  },
  openGraph: {
    title: "Dépannage et support informatique à Évry | TRINEXTA",
    description: "Ordinateur en panne, messagerie bloquée ? Dépannage informatique pour les entreprises à Évry et en Essonne, à distance ou sur site, avec ou sans contrat.",
    url: "/support-informatique",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dépannage et support informatique à Évry | TRINEXTA",
    description: "Ordinateur en panne, messagerie bloquée ? Dépannage informatique pour les entreprises à Évry et en Essonne, à distance ou sur site, avec ou sans contrat.",
    images: ["/images/og-default.png"],
  },
}

export default function SupportInformatiquePage() {
  return <ServicePage {...supportInformatiqueData} />
}