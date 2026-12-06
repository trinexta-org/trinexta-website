import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const subscriber = vi.hoisted(() => ({ findMany: vi.fn() }));
const newsletterEnvoi = vi.hoisted(() => ({ create: vi.fn(), update: vi.fn(), delete: vi.fn(), findMany: vi.fn() }));
vi.mock("@/lib/db", () => ({ prisma: { subscriber, newsletterEnvoi } }));
const sanity = vi.hoisted(() => ({ articleEstEnLigne: vi.fn(), articlesMisEnLigneDepuis: vi.fn() }));
vi.mock("@/lib/newsletter/sanity", () => sanity);

import { annoncerArticlesProgrammes } from "./annonce";
import { demarrerAnnoncesProgrammees } from "./planificateur";

const fetchMock = vi.fn();
const envois = () => fetchMock.mock.calls.filter(([url]) => String(url).includes("/sendMail"));

beforeEach(() => {
  vi.resetAllMocks();
  vi.stubEnv("AZURE_TENANT_ID", "tenant-test");
  vi.stubEnv("AZURE_CLIENT_ID", "client-test");
  vi.stubEnv("AZURE_CLIENT_SECRET", "client-secret-test");
  vi.stubEnv("AZURE_FROM_EMAIL", "contact@trinexta.fr");
  vi.stubEnv("NEWSLETTER_FROM_EMAIL", "newsletter@trinexta.fr");
  vi.stubGlobal("fetch", fetchMock);
  vi.spyOn(console, "error").mockImplementation(() => {});
  subscriber.findMany.mockResolvedValue([{ email: "a@example.com", token: "t1" }]);
  newsletterEnvoi.create.mockResolvedValue({});
  newsletterEnvoi.update.mockResolvedValue({});
  newsletterEnvoi.findMany.mockResolvedValue([]);
  fetchMock.mockImplementation(async (url: string) =>
    url.includes("oauth2") ? Response.json({ access_token: "x" }) : new Response(null, { status: 202 })
  );
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("Annonce des articles programmés", () => {
  it("annonce un article arrivé à sa date et pas encore annoncé", async () => {
    sanity.articlesMisEnLigneDepuis.mockResolvedValue([
      { slug: "nouveau", titre: "Nouveau", extrait: null, imageUrl: null },
      { slug: "ancien", titre: "Ancien", extrait: null, imageUrl: null },
    ]);
    newsletterEnvoi.findMany.mockResolvedValue([{ slug: "ancien" }]);

    expect(await annoncerArticlesProgrammes(new Date("2026-12-07T01:00:00Z"))).toBe(1);
    expect(sanity.articlesMisEnLigneDepuis).toHaveBeenCalledWith("2026-12-04");
    expect(newsletterEnvoi.create).toHaveBeenCalledTimes(1);
    expect(newsletterEnvoi.create).toHaveBeenCalledWith({ data: { slug: "nouveau", titre: "Nouveau" } });
    expect(envois()).toHaveLength(1);
  });

  it("ne fait rien sans article récent", async () => {
    sanity.articlesMisEnLigneDepuis.mockResolvedValue([]);
    expect(await annoncerArticlesProgrammes()).toBe(0);
    expect(newsletterEnvoi.findMany).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("s'arrête si l'expéditeur newsletter manque", async () => {
    vi.stubEnv("NEWSLETTER_FROM_EMAIL", "");
    expect(await annoncerArticlesProgrammes()).toBe(0);
    expect(sanity.articlesMisEnLigneDepuis).not.toHaveBeenCalled();
  });
});

describe("Planificateur", () => {
  it("ne démarre pas hors production", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://staging.trinexta.fr");
    expect(demarrerAnnoncesProgrammees()).toBe(false);
  });
});
