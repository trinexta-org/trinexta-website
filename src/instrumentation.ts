// Appelé une fois au démarrage du serveur Next.js.
export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;
  const { demarrerAnnoncesProgrammees } = await import("@/lib/newsletter/planificateur");
  demarrerAnnoncesProgrammees();
}
