// Offres promues qu'un CTA peut transmettre au formulaire de contact via `?offre=`.
// Le slug est stocké en base et repris dans l'email : ne pas le renommer sans migrer les données.
// Depuis le 28/11/2026, une seule offre publique : Sérénité. Les deux anciens slugs restent
// acceptés (liens déjà diffusés, demandes en base) et s'affichent comme « Sérénité ».
export const OFFRE_SLUGS = ["serenite", "serenite-essentielle", "serenite-complete"] as const;

export type OffreSlug = (typeof OFFRE_SLUGS)[number];

export const LIBELLES_OFFRES: Record<OffreSlug, string> = {
  serenite: "Sérénité",
  "serenite-essentielle": "Sérénité",
  "serenite-complete": "Sérénité",
};

export function isOffreSlug(value: string | null | undefined): value is OffreSlug {
  return !!value && (OFFRE_SLUGS as readonly string[]).includes(value);
}

/** Lien du formulaire de contact pré-qualifié pour une offre (demande de devis). */
export function getOffreContactHref(slug: OffreSlug = "serenite") {
  return `/contact?type=devis&offre=${slug}#formulaire`;
}
