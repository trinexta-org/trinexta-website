import type { Metadata } from "next";
import { ServicePage } from "@/components/services/ServicePage";
import { getServiceData } from "@/data/services";

export const metadata: Metadata = {
  title: "Cybersécurité TPE et PME en Essonne",
  description: "Compte compromis, ordinateur infecté : protection des postes par EDR, double authentification et sensibilisation des équipes. Point de sécurité offert.",
  alternates: {
    canonical: "/cybersecurite",
  },
  openGraph: {
    title: "Cybersécurité TPE et PME en Essonne | TRINEXTA",
    description: "Compte compromis, ordinateur infecté : protection des postes par EDR, double authentification et sensibilisation des équipes. Point de sécurité offert.",
    url: "/cybersecurite",
    type: "website",
    images: [{ url: "/images/og-default.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cybersécurité TPE et PME en Essonne | TRINEXTA",
    description: "Compte compromis, ordinateur infecté : protection des postes par EDR, double authentification et sensibilisation des équipes. Point de sécurité offert.",
    images: ["/images/og-default.png"],
  },
};

export default async function CybersecuritePage() {
  const data = await getServiceData("cybersecurite");
  return <ServicePage {...data} />;
}
