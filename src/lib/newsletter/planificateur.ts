import { annoncerArticlesProgrammes } from "./annonce";

// Passage programmé des annonces newsletter, lancé au démarrage du serveur
// (src/instrumentation.ts). Production uniquement : staging partage le dataset
// Sanity et n'a pas à écrire aux abonnés.
export const INTERVALLE_MS = 15 * 60 * 1000;
const PREMIER_PASSAGE_MS = 60 * 1000;

const marqueur = globalThis as typeof globalThis & { __annoncesNewsletter?: boolean };

export function estProduction() {
  return process.env.NEXT_PUBLIC_SITE_URL === "https://trinexta.fr";
}

async function passage() {
  try {
    const n = await annoncerArticlesProgrammes();
    if (n > 0) console.info(`[newsletter] ${n} article(s) programmé(s) annoncé(s)`);
  } catch (error) {
    console.error("[newsletter] passage programmé en erreur", error);
  }
}

export function demarrerAnnoncesProgrammees() {
  if (!estProduction() || marqueur.__annoncesNewsletter) return false;
  marqueur.__annoncesNewsletter = true;
  setTimeout(passage, PREMIER_PASSAGE_MS).unref();
  setInterval(passage, INTERVALLE_MS).unref();
  return true;
}
