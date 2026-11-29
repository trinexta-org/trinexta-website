import { afterEach, describe, expect, it, vi } from "vitest";
import { trackEvent, trackLead } from "./mesure";

// L'env de test est "node" : on simule window/gtag a la main.
const stubWindow = (gtag?: unknown) =>
  vi.stubGlobal("window", gtag === undefined ? {} : { gtag });

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("trackEvent", () => {
  it("envoie l'evenement a GA4 quand gtag est charge", () => {
    const gtag = vi.fn();
    stubWindow(gtag);

    trackEvent("cta_click", { cta_id: "final_cta" });

    expect(gtag).toHaveBeenCalledWith("event", "cta_click", { cta_id: "final_cta" });
  });

  it("ne fait rien sans accord (gtag absent)", () => {
    stubWindow();
    expect(() => trackEvent("cta_click")).not.toThrow();
  });

  it("ne casse jamais le parcours si gtag leve une erreur", () => {
    stubWindow(() => {
      throw new Error("bloqueur");
    });
    expect(() => trackEvent("cta_click")).not.toThrow();
  });
});

describe("trackLead", () => {
  it("emet l'evenement recommande generate_lead", () => {
    const gtag = vi.fn();
    stubWindow(gtag);

    trackLead({ form_id: "contact_principal" });

    expect(gtag).toHaveBeenCalledWith("event", "generate_lead", {
      form_id: "contact_principal",
    });
  });
});
