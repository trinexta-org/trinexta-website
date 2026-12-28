import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { getServiceData } from "@/data/services";

export const metadata: Metadata = {
  title: "Infogérance et maintenance informatique Essonne",
  description: "Surveillance des postes, mises à jour, protection et suivi : TRINEXTA entretient l'informatique des TPE et PME d'Évry et de l'Essonne. État des lieux offert.",
  alternates: {
    canonical: "/infogerance",
  },
  openGraph: {
    title: "Infogérance et maintenance informatique Essonne | TRINEXTA",
    description: "Surveillance des postes, mises à jour, protection et suivi : TRINEXTA entretient l'informatique des TPE et PME d'Évry et de l'Essonne. État des lieux offert.",
    url: "/infogerance",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Infogérance et maintenance informatique Essonne | TRINEXTA",
    description: "Surveillance des postes, mises à jour, protection et suivi : TRINEXTA entretient l'informatique des TPE et PME d'Évry et de l'Essonne. État des lieux offert.",
    images: ["/images/og-default.png"],
  },
};

export default async function InfogerancePage() {
  const data = await getServiceData("infogerance");
  return <ServicePage {...data} />;
}
