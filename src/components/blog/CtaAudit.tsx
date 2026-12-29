"use client"

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trackEvent } from "@/lib/mesure";
import type { ServiceArticle } from "@/data/blog-services";

/** Bandeau de fin d'article : la page service qui répond au sujet, puis la demande de rappel préremplie. */
export function CtaAudit({ service }: { service: ServiceArticle }) {
  const contactHref = `/contact?besoin=${service.besoin}#formulaire`;

  return (
    <div className="mt-20 p-10 bg-surface-strong border border-secondary/20 rounded-3xl text-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent pointer-events-none" />
      
      <h2 className="text-2xl font-bold mb-4 relative z-10 text-primary">Parlons de votre informatique</h2>
      <p className="text-primary/60 mb-8 max-w-lg mx-auto relative z-10">
        Nous faisons le point avec vous sur vos postes, votre sécurité et vos priorités. L&apos;état des lieux de votre parc est offert.
      </p>
      <p className="relative z-10 mb-2 text-primary">
        {service.intro}{" "}
        <Link href={service.href} className="font-bold underline decoration-secondary underline-offset-4 hover:text-secondary-strong">
          {service.ancre}
        </Link>
      </p>
      
      <div className="relative z-10 pt-4">
        <Link
          href={contactHref}
          onClick={() => {
            trackEvent('cta_click', {
              cta_name: "Être rappelé",
              cta_url: contactHref
            });
          }}
          className="group relative inline-flex items-center gap-4 md:gap-6 bg-transparent border border-secondary/30 px-8 py-4 md:px-12 md:py-6 rounded-xl md:rounded-2xl overflow-hidden transition-all duration-500 hover:border-secondary"
        >
          <div className="absolute inset-0 bg-primary translate-y-[102%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />

          <span className="relative z-10 text-primary group-hover:text-white font-black text-xs md:text-sm uppercase tracking-[0.2em] md:tracking-[0.3em] transition-colors duration-500">
            Être rappelé
          </span>
          
          <div className="relative z-10 text-secondary-strong group-hover:text-white transition-colors duration-500">
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </div>
  );
}