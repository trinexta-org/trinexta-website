import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { getServiceData } from "@/data/services";

export const metadata: Metadata = {
  title: "Sauvegarde informatique pour PME en Essonne",
  description: "Une sauvegarde utile doit pouvoir être restaurée. Nous étudions vos fichiers et vos besoins de reprise ; données hébergées en France, sur proposition.",
  alternates: {
    canonical: "/cloud-sauvegarde",
  },
  openGraph: {
    title: "Sauvegarde informatique pour PME en Essonne | TRINEXTA",
    description: "Une sauvegarde utile doit pouvoir être restaurée. Nous étudions vos fichiers et vos besoins de reprise ; données hébergées en France, sur proposition.",
    url: "/cloud-sauvegarde",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sauvegarde informatique pour PME en Essonne | TRINEXTA",
    description: "Une sauvegarde utile doit pouvoir être restaurée. Nous étudions vos fichiers et vos besoins de reprise ; données hébergées en France, sur proposition.",
    images: ["/images/og-default.png"],
  },
};

export default async function CloudSauvegardePage() {
  const data = await getServiceData("cloud-sauvegarde");
  return <ServicePage {...data} />;
}
