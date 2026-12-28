// Événements de mesure d'audience envoyés à Google Analytics 4.
// GA4 n'est chargé qu'après accord du visiteur (bandeau tarteaucitron, service « gtag ») :
// sans accord, window.gtag n'existe pas et ces fonctions ne font rien.

type MesureParams = Record<string, string | number | boolean | null | undefined>;

interface Tarteaucitron {
  init: (config: Record<string, string | boolean>) => void;
  user: {
    gtagUa?: string;
    gtagCrossdomain?: string[];
    gtagMore?: () => void;
  };
  job?: string[];
  /** Services déclarés par tarteaucitron.services.js (chargé par init). */
  services?: Record<string, { fallback?: () => void }>;
}

declare global {
  interface Window {
    tarteaucitron?: Tarteaucitron;
    /** Durée de conservation du choix, en jours (lue par tarteaucitron à chaque enregistrement). */
    tarteaucitronForceExpire?: number;
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Envoie un événement GA4. Silencieux si GA n'est pas chargé (pas d'accord,
 * hors production) ou si gtag a été remplacé par une extension : la mesure
 * ne casse jamais le parcours du visiteur.
 */
export const trackEvent = (name: string, params: MesureParams = {}): void => {
  try {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", name, params);
    }
  } catch {
    // Mesure perdue, parcours utilisateur préservé.
  }
};

/**
 * Demande de contact acceptée par l'API (événement recommandé GA4 « generate_lead »).
 * À appeler uniquement après une réponse serveur OK, jamais au clic sur un CTA.
 * Aucune donnée personnelle (nom, e-mail, téléphone, message) n'est transmise.
 */
export const trackLead = (params: MesureParams = {}): void => {
  trackEvent("generate_lead", params);
};

/** Événement d'un lien de contact direct. Le numéro et l'adresse ne sont jamais transmis. */
export function evenementLien(href: string | null | undefined): "click_phone" | "click_email" | null {
  if (!href) return null;
  if (/^tel:/i.test(href)) return "click_phone";
  if (/^mailto:/i.test(href)) return "click_email";
  return null;
}
