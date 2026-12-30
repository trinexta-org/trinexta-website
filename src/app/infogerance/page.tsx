import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { getServiceData } from "@/data/services";

export const metadata: Metadata = {
  title: "Infogérance et maintenance informatique Essonne",
  description: "Basés à Évry-Courcouronnes, nous suivons, protégeons et dépannons l'informatique des TPE et PME de l'Essonne, à distance et sur site. État des lieux offert.",
  alternates: {
    canonical: "/infogerance",
  },
  openGraph: {
    title: "Infogérance et maintenance informatique Essonne | TRINEXTA",
    description: "Basés à Évry-Courcouronnes, nous suivons, protégeons et dépannons l'informatique des TPE et PME de l'Essonne, à distance et sur site. État des lieux offert.",
    url: "/infogerance",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Infogérance et maintenance informatique Essonne | TRINEXTA",
    description: "Basés à Évry-Courcouronnes, nous suivons, protégeons et dépannons l'informatique des TPE et PME de l'Essonne, à distance et sur site. État des lieux offert.",
    images: ["/images/og-default.png"],
  },
};

export default async function InfogerancePage() {
  const data = await getServiceData("infogerance");
  return <ServicePage {...data} />;
}
