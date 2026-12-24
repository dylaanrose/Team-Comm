// Identité des deux entreprises derrière La Team Comm, reprise par les mentions légales et les CGV.
// La Team Comm est une marque commune, sans société : chaque entreprise vend et facture ses propres prestations.

export const miseAJour = "23 décembre 2026";

export const entreprises = {
  eclipsia: {
    nom: "Eclipsia",
    personne: "Elena Rhin",
    adresse: "2 rue des Fleurs, 67870 Bischoffsheim",
    immatriculation: "Registre national des entreprises, SIREN 101 347 227 · SIRET 101 347 227 00015",
    tva: "TVA non applicable, article 293 B du Code général des impôts",
    tel: "06 95 51 07 93",
    email: "eclipsiagence@gmail.com",
  },
  agoria: {
    nom: "Agoria",
    personne: "Dylan Rosé",
    adresse: "60 rue François Ier, 75008 Paris",
    immatriculation: "RCS Paris 881 203 384 · SIRET 881 203 384 00030",
    tva: "TVA non applicable, article 293 B du Code général des impôts",
    tel: "06 27 80 33 39",
    email: "dylan@agoria.io",
  },
};
export type Entreprise = (typeof entreprises)[keyof typeof entreprises];

export const directeurPublication = entreprises.agoria.personne;

export const hebergeur = {
  nom: "IONOS SARL",
  adresse: "7 place de la Gare, BP 70109, 57200 Sarreguemines Cedex",
  immatriculation: "RCS Sarreguemines B 431 303 775",
  tel: "0970 808 911",
  site: "www.ionos.fr",
};
