// Tous les textes et prix du site. Les valeurs entre crochets sont à compléter par l'agence.

export const nav = [
  { label: "Communication", href: "/communication" },
  { label: "Site web", href: "/site-web" },
  { label: "Grand Chelem", href: "#grand-chelem" },
  { label: "Contact", href: "#contact" },
  { label: "Rejoindre", href: "/rejoindre" },
];

// Prénoms seulement, par discrétion.
export const contact = {
  names: "Morgane, Elena et Dylan",
  tel: "06 27 80 33 39",
  email: "studio@lateamcomm.fr",
  instagram: "https://www.instagram.com/lateamcomm",
  direct: "06 27 80 33 39 · studio@lateamcomm.fr", // repris dans les messages d'erreur des formulaires
};

export type PackName =
  | "Kit Club"
  | "Pack Essentiel"
  | "Pack Terrain"
  | "Pack Signature"
  | "Site Express"
  | "Site Club"
  | "Pack Grand Chelem"
  | "Pack sur mesure";

/** `monthly` : formule payée au mois, donc concernée par la durée d'engagement. */
export const packOptions: { value: PackName; label: string; monthly?: boolean }[] = [
  { value: "Kit Club", label: "Communication : Kit Club, 390 € une fois" },
  { value: "Pack Essentiel", label: "Communication : Pack Essentiel, 290 € par mois", monthly: true },
  { value: "Pack Terrain", label: "Communication : Pack Terrain, 490 € par mois", monthly: true },
  { value: "Pack Signature", label: "Communication : Pack Signature, 690 € par mois", monthly: true },
  { value: "Site Express", label: "Site web : Site Express, 490 € une fois" },
  { value: "Site Club", label: "Site web : Site Club, 890 € une fois" },
  { value: "Pack Grand Chelem", label: "Pack Grand Chelem : pack communication + site à −20 %", monthly: true },
  { value: "Pack sur mesure", label: "Je crée mon pack : pack sur mesure, sur devis" },
];

/** contain : image montrée en entière (planche, capture) ; video : boucle muette, src sert d'image d'attente ; ratio : format sur mobile (3/2 par défaut). */
export type Photo = { src: string; alt: string; contain?: boolean; video?: string; ratio?: string };

export const photos = {
  terrain: { src: "/media/terrain.jpg", alt: "Terrain de football amateur vide, de nuit, sous les projecteurs" },
  film: { src: "/media/film.jpg", alt: "Un vidéaste accroupi au bord de la touche filme une rencontre de nuit" },
  hero: { src: "/media/hero.jpg", alt: "Un vidéaste filme un match de village depuis la main courante" },
  joueur: { src: "/media/joueur.jpg", alt: "Portrait d’un joueur en maillot violet, bras croisés sous la pluie" },
  victoire: { src: "/media/victoire.jpg", alt: "Des joueurs en violet fêtent un but sous les projecteurs" },
  coach: { src: "/media/coach.jpg", alt: "Une entraîneuse répond au micro au bord du terrain" },
  benevole: { src: "/media/benevole.jpg", alt: "Un bénévole devant un ordinateur au club-house, tard le soir" },
  panneaux: { src: "/media/panneaux.jpg", alt: "Des panneaux de partenaires, vierges, le long de la main courante" },
  tacle: { src: "/media/tacle.jpg", alt: "Tacle glissé sur une pelouse détrempée" },
  handball: { src: "/media/handball.jpg", alt: "Tir en suspension d’une handballeuse au-dessus de la défense" },
  rugby: { src: "/media/rugby.jpg", alt: "Mêlée de rugby, de la vapeur monte des maillots" },
  mediaday: { src: "/media/mediaday.jpg", alt: "Séance photo et vidéo d’un joueur dans un gymnase sombre" },
  telephone: { src: "/media/telephone-site.jpg", alt: "Le site d’un club fictif sur un téléphone, au bord du terrain" },
} satisfies Record<string, Photo>;

/** Les membres de la team, dans l'ordre d'affichage. */
export const equipe = [
  { nom: "Morgane", role: "Vidéo", taches: ["Résumés de match", "Réels", "TikTok", "Montage vidéo"], photo: { src: "/media/equipe/morgane.webp", alt: "Morgane, en robe violette, dans un parc au soleil" } },
  { nom: "Elena", role: "Vidéo", taches: ["Résumés de match", "Réels", "TikTok", "Montage vidéo"], photo: { src: "/media/equipe/elena.webp", alt: "Elena, en veste noire et cravate, devant une grille en fer forgé" } },
  { nom: "Dylan", role: "Affiches et visuels", taches: ["Affiches de match", "Annonce du groupe", "Résultats du week-end"], photo: { src: "/media/equipe/dylan.webp", alt: "Dylan, en sweat bleu marine, bras croisés devant un mur blanc" } },
];

/** Résumés de match réalisés pour l'AS Bischoffsheim. */
export const resumes = [
  { src: "/media/realisations/resume-match-1.mp4", poster: "/media/realisations/resume-match-1-poster.jpg", titre: "Résumé de match", contexte: "District 1", duree: "3 min" },
  { src: "/media/realisations/resume-match-2.mp4", poster: "/media/realisations/resume-match-2-poster.jpg", titre: "Résumé de match", contexte: "Régional 3", duree: "2 min 45" },
];

export type Row = { title: string; text: string; photo?: Photo };

export const constat: Row[] = [
  {
    title: "Des bénévoles déjà pris",
    text: "Le secrétaire, l’entraîneur, le parent de joueur : personne n’a deux heures par semaine pour préparer des visuels ou mettre un site à jour.",
    photo: photos.benevole,
  },
  {
    title: "Des réseaux irréguliers",
    text: "Trois publications à la rentrée, plus rien en novembre. Le club vit, mais personne ne le voit.",
    photo: photos.terrain,
  },
  {
    title: "Des partenaires invisibles",
    text: "Vos sponsors financent la saison. Ils attendent d’être vus ailleurs que sur un panneau au bord du terrain.",
    photo: photos.panneaux,
  },
];

export const metiers: Row[] = [
  {
    title: "Image de marque",
    text: "Logo, couleurs, typographies : une identité qu’on reconnaît au premier regard.",
    photo: { src: "/media/realisations/identite-bischoffsheim.webp", ratio: "1312/1057", alt: "Planche d’identité « Maison × Mixte » pour l’AS Bischoffsheim : palette rouge, noir et or, typographies, prochain match, équipes, boutique, événements et partenaires", contain: true },
  },
  {
    title: "Affiches des rencontres",
    text: "L’annonce du match, la composition, le résultat. Chaque week-end, à vos couleurs.",
    photo: { src: "/media/realisations/affiche-faig.webp", ratio: "4/5", alt: "Affiche « Jour de match » de l’AS Bischoffsheim contre Illkirch-Graffenstaden FA 2 en Régional 3, le 25 octobre à 14 h 30 au stade municipal" },
  },
  {
    title: "Vidéos et interviews",
    text: "Reels dynamiques et parole aux joueurs, aux coachs, aux bénévoles. Format vertical.",
    photo: { src: "/media/realisations/video-faig-poster.jpg", ratio: "4/5", alt: "Vidéo du match contre Illkirch-Graffenstaden en Régional 3 : temps forts et interviews des joueurs au bord du terrain", video: "/media/realisations/video-faig.mp4" },
  },
];

export const contenuSite: Row[] = [
  { title: "Équipes et encadrement", text: "Chaque équipe a sa page : effectif, entraîneurs, créneaux d’entraînement.", photo: photos.victoire },
  { title: "Calendrier et résultats", text: "Le prochain match et les scores du week-end, mis à jour en deux minutes.", photo: photos.rugby },
  { title: "Actualités", text: "Les temps forts du club, repris de vos réseaux pour ne rien écrire deux fois.", photo: photos.handball },
  { title: "Partenaires", text: "Une page dédiée à vos sponsors, avec leur logo et un lien vers leur site.", photo: photos.panneaux },
  { title: "Inscriptions et contact", text: "Un formulaire en ligne pour les nouvelles licences et les demandes d’essai.", photo: photos.benevole },
  { title: "Adapté au téléphone", text: "La majorité de vos visiteurs arrivent depuis leur mobile : le site est pensé pour eux d’abord.", photo: photos.telephone },
];

export const offres = [
  {
    key: "A",
    title: "Communication",
    text: "Affiches, résultats, Reels. Quatre packs, du kit autonome à l’équipe dédiée, jusqu’à −15 % sur la saison.",
    price: "Dès 290 € / mois",
    href: "/communication",
    photo: photos.tacle,
  },
  {
    key: "B",
    title: "Site web",
    text: "Un site à vos couleurs : équipes, calendrier, partenaires, inscriptions.",
    price: "Dès 490 €",
    href: "/site-web",
    photo: photos.telephone,
  },
  {
    key: "C",
    title: "Grand Chelem",
    text: "Un pack communication et un site réunis, avec 20 % de remise sur le site.",
    price: "Site −20 %",
    href: "#grand-chelem",
    photo: photos.victoire,
  },
];

export type Pack = {
  name: string;
  pick?: PackName;
  tag: string;
  price: number;
  unit: string;
  text: string;
  items: string[];
  cta: string;
  featured?: boolean;
};

export const packsCommunication: Pack[] = [
  {
    name: "Pack Essentiel", pick: "Pack Essentiel", tag: "Visuels et identité", price: 290, unit: "par mois",
    text: "Pour les clubs qui veulent une communication régulière.",
    items: ["4 affiches de rencontres", "4 visuels de résultats", "Modèles aux couleurs du club", "Programmation Instagram et Facebook", "Mise en avant de vos sponsors", "Planning éditorial simplifié", "Création de l’identité visuelle du club"],
    cta: "Choisir Essentiel",
  },
  {
    name: "Pack Terrain", pick: "Pack Terrain", tag: "2 Reels par mois", price: 490, unit: "par mois",
    text: "Pour développer la présence et l’image du club.",
    items: ["Tout le Pack Essentiel", "2 Reels par mois", "Interview de match, challenge ou trend"],
    cta: "Choisir Terrain", featured: true,
  },
  {
    name: "Pack Signature", pick: "Pack Signature", tag: "4 Reels par mois", price: 690, unit: "par mois",
    text: "L’expérience média complète pour un club ambitieux.",
    items: ["Tout le Pack Terrain", "2 Reels de plus, soit 4 par mois", "Interview de match, challenge ou trend"],
    cta: "Choisir Signature",
  },
];

export const kitClub = {
  price: 390,
  unit: "une fois, puis 190 € par saison pour la mise à jour",
  text: "Nous créons vos modèles, nous formons vos bénévoles, vous publiez quand vous voulez.",
  items: [
    "Modèles Canva à l’image du club",
    "Affiche, composition, résultat, recrutement, homme du match",
    "Un guide de publication d’une page",
    "Une formation de 2 h pour vos bénévoles",
    "Création de l’identité visuelle du club",
  ],
};

export const packsSite: Pack[] = [
  {
    name: "Site Express", pick: "Site Express", tag: "Une page", price: 490, unit: "une fois",
    text: "L’essentiel du club sur une seule page, pour exister en ligne.",
    items: ["Une page complète à vos couleurs", "Présentation, équipes, contact", "Partenaires et liens vers vos réseaux", "Adapté au téléphone", "Mise en ligne sur votre nom de domaine"],
    cta: "Choisir Site Express",
  },
  {
    name: "Site Club", pick: "Site Club", tag: "Site complet", price: 890, unit: "une fois",
    text: "Le site complet du club, que vos bénévoles font vivre.",
    items: ["Jusqu’à 8 pages à vos couleurs", "Calendrier et résultats", "Actualités et galerie photo", "Page partenaires", "Formulaire d’inscription en ligne", "Formation de 1 h pour vos bénévoles"],
    cta: "Choisir Site Club", featured: true,
  },
  {
    name: "Suivi", tag: "En option", price: 39, unit: "par mois",
    text: "Nous gardons le site en ligne, à jour et sauvegardé.",
    items: ["Hébergement et nom de domaine", "Mises à jour et sauvegardes", "Petites modifications à la demande"],
    cta: "Ajouter le suivi",
  },
];

/** « Je crée mon pack » : `once` = option à cocher, sinon quantité par mois. */
export type Service = { name: string; hint: string; once?: boolean };
export const servicesSurMesure: { title: string; items: Service[] }[] = [
  {
    title: "Visuels",
    items: [
      { name: "Affiche d’avant-match", hint: "L’annonce de la rencontre, à vos couleurs" },
      { name: "Visuel de résultat", hint: "Le score du week-end, avec votre partenaire" },
      { name: "Composition d’équipe", hint: "Le onze de départ avant le coup d’envoi" },
      { name: "Visuel d’annonce", hint: "Recrutement, événement, tournoi, assemblée" },
      { name: "Visuel partenaire", hint: "Mise en avant d’un sponsor" },
    ],
  },
  {
    title: "Vidéos",
    items: [
      { name: "Reel", hint: "Challenge, trend, coulisses, format vertical" },
      { name: "Interview de match", hint: "Joueur ou coach au micro, sous-titrée" },
      { name: "Résumé de match", hint: "Les temps forts de la rencontre en vidéo" },
      { name: "Présentation de joueur", hint: "Portrait vidéo d’un joueur ou d’une joueuse" },
    ],
  },
  {
    title: "Publications et stories",
    items: [
      { name: "Publication de match", hint: "Le post du jour J, texte et visuel" },
      { name: "Carrousel photos", hint: "Plusieurs photos de la rencontre en un post" },
      { name: "Story", hint: "Avant-match, en direct, résultat" },
      { name: "Reportage photo", hint: "Une rencontre photographiée au bord du terrain" },
    ],
  },
  {
    title: "Options",
    items: [
      { name: "Identité visuelle du club", hint: "Logo, couleurs, typographies", once: true },
      { name: "Modèles Canva", hint: "Vos visuels prêts à remplir", once: true },
      { name: "Media Day", hint: "Séance photo et vidéo de l’effectif", once: true },
      { name: "Programmation des réseaux", hint: "Planning et publication sur Instagram et Facebook", once: true },
    ],
  },
];

/** Pack Grand Chelem : le pack communication au tarif normal, le site remisé. */
export const grandChelem = {
  siteOff: 20,
  comm: packsCommunication,
  sites: packsSite.filter((p) => p.unit === "une fois"),
};

export const etapesAccueil = [
  { title: "La rencontre", text: "20 minutes au club, un soir d’entraînement. Nous venons avec l’affiche de votre prochain match." },
  { title: "Le kit", text: "Vos modèles aux couleurs du club, prêts en deux semaines." },
  { title: "Le mois pilote", text: "Un mois pour juger sur pièces, sans engagement." },
  { title: "La saison", text: "Nous publions chaque semaine, jusqu’au dernier match." },
];

export const etapesSite = [
  { title: "Le brief", text: "20 minutes pour comprendre le club, ses équipes et ce que vos visiteurs cherchent." },
  { title: "La maquette", text: "Vous voyez le site à vos couleurs avant qu’il existe. Vous validez, ou nous corrigeons." },
  { title: "La mise en ligne", text: "Nous publions le site sur votre nom de domaine. Délai : 2 à 3 semaines." },
  { title: "La formation", text: "Une heure avec vos bénévoles pour publier un résultat ou une actualité." },
];

export const faqAccueil = [
  { q: "Nous n’avons pas le budget. Comment faire ?", a: "Trois partenaires à 1 000 € couvrent le Pack Essentiel sur la saison, et nous vous aidons à les convaincre. Sinon, le Kit Club à 390 € vous rend autonomes." },
  { q: "Un bénévole s’en occupe déjà. Que devient-il ?", a: "Il garde la main. Le Kit Club lui rend ses soirées, un pack Team Comm le libère pour le terrain." },
  { q: "Sommes-nous engagés sur la durée ?", a: "Vous choisissez : au mois, à la demi-saison (−5 %) ou à la saison complète (−15 %). Vous pouvez commencer par un mois pour juger sur pièces." },
  { q: "Et les photos des enfants ?", a: "Nous fournissons le modèle d’autorisation de droit à l’image et nous ne publions que les licenciés autorisés." },
  { q: "Jusqu’où vous déplacez-vous ?", a: "Nous couvrons toute l’Alsace. Au-delà, le Pack Essentiel, le Kit Club et les sites web se font à distance." },
];

export const faqSite = [
  { q: "Qui met le site à jour ?", a: "Vos bénévoles, après une formation d’une heure. Avec l’option Suivi, nous nous en chargeons." },
  { q: "Le site nous appartient-il ?", a: "Oui. Le site et le nom de domaine sont au nom du club." },
  { q: "Nous avons déjà un site. Pouvez-vous le reprendre ?", a: "Oui. Nous récupérons vos textes et vos photos, et nous repartons d’une base propre à vos couleurs." },
  { q: "Peut-on payer les licences en ligne ?", a: "C’est possible, sur devis. Le formulaire d’inscription est inclus dans le Site Club, le paiement en ligne est une option." },
];

/* ---------- Page « Rejoins la team » (créateurs, tutoiement) ---------- */

export const delaiReponse = "48\u00a0heures";

/** Propositions à cocher du formulaire de candidature. */
export const choixCandidature = {
  competences: ["Tournage", "Montage", "Photo", "Visuels (Canva, Photoshop…)", "Motion design", "Face caméra", "Interviews"],
  materiel: ["Smartphone", "Appareil photo hybride ou reflex", "Caméra", "Trépied", "Stabilisateur (gimbal)", "Micro-cravate", "Micro-canon", "Éclairage LED", "Drone", "Ordinateur pour le montage"],
  logiciels: ["CapCut", "Premiere Pro", "Final Cut Pro", "DaVinci Resolve", "After Effects", "Lightroom", "Photoshop", "Canva", "InShot", "VN"],
};

export const rowsTeam: Row[] = [
  { title: "Des missions payées", text: "Tu fais déjà le travail, souvent gratuitement. Avec la team, chaque mission est rémunérée.", photo: photos.victoire },
  { title: "Des clubs qu’on t’apporte", text: "On signe les clubs, on t’envoie sur ceux de ton secteur. Tu te concentres sur le terrain, pas sur la prospection.", photo: photos.panneaux },
  { title: "Une méthode et des modèles", text: "Charte, modèles d’affiches, méthode de tournage, relecture avant publication : tu progresses à chaque mission.", photo: photos.mediaday },
  { title: "Un nom qui ouvre des portes", text: "Tu n’arrives plus seul au club : tu arrives avec une agence, des références et des tarifs clairs.", photo: photos.coach },
];

export const etapesTeam = [
  { title: "La candidature", text: "Le formulaire en bas de page, avec des liens vers ce que tu as déjà publié." },
  { title: "L’échange et le test", text: "20 minutes au téléphone, puis un Reel à monter en 48 h à partir de rushes qu’on t’envoie." },
  { title: "La formation", text: "Gratuite et obligatoire : la charte, la méthode, les modèles, la relation avec les clubs." },
  { title: "La première mission", text: "En binôme avec quelqu’un de la team. Ensuite, tu prends tes missions en autonomie." },
];

export const gainsTeam = [
  { key: "Tu réalises", title: "Une part de chaque mission", text: "On t’envoie sur un club qui a signé. Pour chaque mission que tu réalises, tu touches ta part." },
  { key: "Tu apportes", title: "Une commission par club signé", text: "Tu nous présentes un club et il signe : tu touches une commission sur son contrat, même si c’est un autre créateur qui le suit." },
];

export const profilTeam = {
  regarde: ["Ton travail déjà publié", "Ta régularité, semaine après semaine", "Ta connaissance du sport amateur", "Ta fiabilité : délais, ponctualité au match"],
  attend: ["18 ans ou plus", "Statut de micro-entrepreneur, ou prêt à le créer", "La charte de la team appliquée à chaque publication", "De la discrétion sur la vie des clubs"],
};

export const faqTeam = [
  { q: "Je dois arrêter de faire le contenu de mon club\u00a0?", a: "Non. Tu continues. Et si ton club veut passer à la vitesse supérieure, il peut devenir client : c’est toi qui le suis, et tu touches ta part." },
  { q: "Il faut un statut pour être payé\u00a0?", a: "Oui, le statut de micro-entrepreneur : il se crée gratuitement en ligne, en quelques jours. On t’explique tout pendant la formation." },
  { q: "Il faut du matériel professionnel\u00a0?", a: "Non. Un téléphone récent et un micro-cravate suffisent pour commencer. On regarde ce que tu fais, pas ce avec quoi tu le fais." },
  { q: "Combien je peux gagner\u00a0?", a: "Ça dépend du nombre de missions que tu prends et des clubs que tu apportes. Les pourcentages sont détaillés pendant l’entretien." },
  { q: "La formation est payante\u00a0?", a: "Non. Elle est gratuite, obligatoire, et réservée aux candidats retenus après l’entretien et le test." },
  { q: "Qui gère la relation avec le club\u00a0?", a: "Le contrat est signé et facturé par l’entreprise de la team qui porte la prestation : Eclipsia pour la communication, Agoria pour les sites web. Toi, tu es l’interlocuteur du club sur le terrain, et tu factures ta part à cette entreprise." },
  { q: "Quels secteurs recherchez-vous\u00a0?", a: "Nous recrutons dans toute l’Alsace. Tu es plus loin\u00a0? Candidate quand même : on garde ton profil pour la suite." },
];

/* ---------- Résultats : AS Bischoffsheim, statistiques Meta (captures du 13 décembre 2026) ---------- */
export const resultats = {
  intro: "Depuis plus d’un an et demi, nous faisons vivre les réseaux de l’AS Bischoffsheim, club de football en Régional 3 dans le Grand Est. Voici ce que ça donne.",
  source: "Statistiques Meta Business Suite, Facebook et Instagram, du 25 août 2025 au 13 décembre 2026. Abonnés Instagram : 90 derniers jours.",
  plateformes: [
    { nom: "Facebook", vues: 2365673, abonnes: 2425, croissance: "+51 %", periode: "en 16 mois" },
    { nom: "Instagram", vues: 1388121, abonnes: 915, croissance: "+56,9 %", periode: "en 90 jours" },
  ],
  faits: [
    { chiffre: "76 %", texte: "des vues viennent de personnes qui ne suivaient pas encore le club" },
    { chiffre: "189 jours", texte: "de vidéo regardée sur Facebook, en temps cumulé" },
    { chiffre: "125 472", texte: "vues pour une seule interview, sur Facebook" },
    { chiffre: "127 516", texte: "visites de la page Facebook du club, +136 %" },
  ],
};
