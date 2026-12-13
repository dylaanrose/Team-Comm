/** Nombre avec espaces insécables entre les milliers : 2 365 673. */
export const nombre = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
export const euro = (n: number) => nombre(n) + "\u00a0€";

/** Durée d'engagement : le tarif affiché de base vaut pour un mois. */
export const engagements = [
  { id: "mois", label: "1 mois", off: 0 },
  { id: "demi", label: "Demi-saison", off: 5 },
  { id: "saison", label: "Saison complète", off: 15 },
] as const;
export type Engagement = (typeof engagements)[number]["id"];

export const offOf = (e: Engagement) => engagements.find((x) => x.id === e)!.off;

/** Prix après remise, arrondi à l'euro inférieur : la remise réelle n'est jamais sous celle annoncée. */
export const discounted = (price: number, off: number) => Math.floor((price * (100 - off)) / 100);
