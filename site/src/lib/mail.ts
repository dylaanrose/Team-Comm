// Demandes du site : validation et contenu des deux e-mails (agence + accusé de réception).
// Aucune dépendance : utilisé par la route /api/contact et vérifié par mail.test.ts.

export type Kind = "club" | "createur";
type Champ = [key: string, label: string, required?: boolean];

const champs: Record<Kind, Champ[]> = {
  club: [
    ["nom", "Nom", true], ["club", "Club", true], ["email", "E-mail", true], ["sport", "Sport"],
    ["formule", "Formule"], ["engagement", "Durée d’engagement"], ["message", "Message"],
  ],
  createur: [
    ["nom", "Prénom et nom", true], ["email", "E-mail", true], ["secteur", "Ville ou secteur", true],
    ["liens", "Liens vers son travail", true], ["clubs", "Clubs suivis"], ["competences", "Compétences", true],
    ["materiel", "Matériel"], ["logiciels", "Logiciels"], ["materiel_autre", "Autre matériel"],
    ["dispo", "Disponibilités", true], ["statut", "Statut", true], ["motivation", "Motivation", true],
    ["majeur", "18 ans ou plus", true],
  ],
};

export type Demande = { kind: Kind; nom: string; email: string; club: string; rows: [string, string][] };

const texte = (v: unknown) => (Array.isArray(v) ? v.map(String).join(", ") : typeof v === "string" ? v : "").trim().slice(0, 5000);
export const emailValide = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) && e.length <= 254;

/** Lit et vérifie les données reçues. Renvoie un message d'erreur lisible si elles sont incomplètes. */
export function lire(data: Record<string, unknown>): Demande | { error: string } {
  const kind = data.type === "createur" ? "createur" : data.type === "club" ? "club" : null;
  if (!kind) return { error: "Type de demande inconnu." };
  const rows: [string, string][] = [];
  for (const [key, label, required] of champs[kind]) {
    const v = texte(data[key]);
    if (required && !v) return { error: `Champ manquant : ${label}.` };
    if (v) rows.push([label, key === "majeur" ? "Oui" : v]);
  }
  const email = texte(data.email);
  if (!emailValide(email)) return { error: "Adresse e-mail invalide." };
  return { kind, nom: texte(data.nom), email, club: texte(data.club), rows };
}

export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const br = (s: string) => esc(s).replace(/\n/g, "<br>");

// Couleurs et polices du site. Les e-mails sont sombres comme le site : les messageries qui inversent les couleurs les laissent tels quels.
const C = { noir: "#0a0a0a", carte: "#15151c", creux: "#101016", ligne: "#2a2a35", blanc: "#f5f5f5", muted: "#a3a3b2", violet: "#7b3cff", bleu: "#00b3ff", rec: "#f70504" };
const DISPLAY = "'Bebas Neue',Impact,'Arial Narrow',Arial,sans-serif";
const SANS = "Inter,'Helvetica Neue',Helvetica,Arial,sans-serif";
const degrade = `background:${C.violet};background-image:linear-gradient(90deg,${C.violet},${C.bleu})`;

const eyebrow = (t: string, couleur: string = C.bleu) =>
  `<p style="margin:0 0 14px;font:700 12px/1.5 ${SANS};letter-spacing:3px;text-transform:uppercase;color:${couleur}">${t}</p>`;
const h1 = (t: string) =>
  `<h1 class="h1" style="margin:0 0 18px;font:400 52px/0.95 ${DISPLAY};letter-spacing:0.5px;text-transform:uppercase;color:${C.blanc}">${t}</h1>`;
const p = (t: string, extra = "") => `<p style="margin:0 0 14px;font:400 16px/1.6 ${SANS};color:${C.muted};${extra}">${t}</p>`;
const bloc = (html: string, pad = "32px 40px") => `<tr><td class="px" style="padding:${pad}">${html}</td></tr>`;

function bouton(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:8px"><tr><td style="${degrade};border-radius:6px">
<a href="${esc(href)}" style="display:inline-block;padding:15px 28px;font:700 14px/1 ${SANS};letter-spacing:1.5px;text-transform:uppercase;color:#ffffff;text-decoration:none">${label}&nbsp;&rarr;</a></td></tr></table>`;
}

/** Suivi en trois étapes : la première est faite. */
function etapes(list: [string, string][]) {
  const cells = list.map(([t, s], i) => {
    const rond = i === 0
      ? `<td width="34" height="34" align="center" style="${degrade};border-radius:17px;font:700 15px/34px ${SANS};color:#ffffff">&#10003;</td>`
      : `<td width="32" height="32" align="center" style="border:1px solid ${C.ligne};border-radius:17px;font:700 14px/32px ${SANS};color:${C.muted}">${i + 1}</td>`;
    return `<td class="stack" width="33%" valign="top" style="padding:0 8px 0 0">
<table role="presentation" cellpadding="0" cellspacing="0"><tr>${rond}</tr></table>
<p style="margin:12px 0 4px;font:400 22px/1 ${DISPLAY};text-transform:uppercase;color:${i === 0 ? C.blanc : C.muted}">${t}</p>
<p style="margin:0 0 16px;font:400 13px/1.45 ${SANS};color:${C.muted}">${s}</p></td>`;
  }).join("");
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.creux};border:1px solid ${C.ligne};border-radius:10px"><tr><td style="padding:22px 20px 6px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${cells}</tr></table></td></tr></table>`;
}

/** Chiffres clés de la demande, en tête de l'e-mail de l'agence. */
function cles(list: [string, string][]) {
  if (!list.length) return "";
  const cells = list.map(([k, v]) => `<td class="stack" valign="top" style="padding:16px 18px;background:${C.creux};border:1px solid ${C.ligne};border-radius:8px">
<p style="margin:0 0 8px;font:700 11px/1 ${SANS};letter-spacing:2px;text-transform:uppercase;color:${C.bleu}">${esc(k)}</p>
<p style="margin:0;font:400 24px/1.05 ${DISPLAY};text-transform:uppercase;color:${C.blanc}">${esc(v)}</p></td>`).join(`<td class="gap" width="10" style="font-size:0">&nbsp;</td>`);
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:26px"><tr>${cells}</tr></table>`;
}

function recap(titre: string, rows: [string, string][]) {
  const lignes = rows.map(([k, v], i) => `<tr>
<td class="stack" width="34%" valign="top" style="padding:14px 16px 14px 0;${i ? `border-top:1px solid ${C.ligne};` : ""}font:700 12px/1.5 ${SANS};letter-spacing:1px;text-transform:uppercase;color:${C.muted}">${esc(k)}</td>
<td class="stack v" valign="top" style="padding:14px 0;${i ? `border-top:1px solid ${C.ligne};` : ""}font:400 15px/1.55 ${SANS};color:${C.blanc}">${br(v)}</td></tr>`).join("");
  return `${eyebrow(titre)}<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.creux};border:1px solid ${C.ligne};border-radius:10px">
<tr><td style="height:3px;${degrade};border-radius:10px 10px 0 0;font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:6px 22px 8px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">${lignes}</table></td></tr></table>`;
}

type Page = { preheader: string; base?: string; agence: string; corps: string };

function page({ preheader, base, agence, corps }: Page) {
  const tete = base
    ? `<img src="${esc(base)}/brand/logo-email.png" width="96" height="77" alt="La Team Comm" style="display:block;border:0">`
    : `<span style="font:400 30px/1 ${DISPLAY};letter-spacing:1px;color:${C.blanc}">LA TEAM COMM</span>`;
  const site = base ? ` · <a href="${esc(base)}" style="color:${C.muted};text-decoration:underline">${esc(base.replace(/^https?:\/\//, ""))}</a>` : "";
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><title>La Team Comm</title>
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Inter:wght@400;700&display=swap" rel="stylesheet">
<style>a{color:${C.bleu}}@media (max-width:620px){.px{padding-left:22px!important;padding-right:22px!important}.h1{font-size:42px!important}
.stack{display:block!important;width:100%!important;box-sizing:border-box}.gap{display:block!important;height:10px!important;width:100%!important}.v{padding-top:0!important;border-top:0!important}}</style></head>
<body style="margin:0;padding:0;background:${C.noir}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}&#8199;&#65279;&#847;&#8199;&#65279;&#847;&#8199;&#65279;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.noir}"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:${C.carte};border:1px solid ${C.ligne};border-radius:14px;overflow:hidden">
<tr><td class="px" style="padding:26px 40px;background:${C.noir}"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
<td>${tete}</td><td align="right" style="font:700 11px/1 ${SANS};letter-spacing:2px;color:${C.muted}"><span style="color:${C.rec};font-size:14px">&#9679;</span>&nbsp;REC</td></tr></table></td></tr>
<tr><td style="height:4px;${degrade};font-size:0;line-height:0">&nbsp;</td></tr>
${corps}
<tr><td class="px" style="padding:26px 40px;background:${C.noir};border-top:1px solid ${C.ligne}">
<p style="margin:0 0 6px;font:400 22px/1 ${DISPLAY};letter-spacing:0.5px;text-transform:uppercase;color:${C.blanc}">La Team Comm</p>
<p style="margin:0;font:400 13px/1.6 ${SANS};color:${C.muted}">L’agence créative au service du sport.<br><a href="mailto:${esc(agence)}" style="color:${C.muted};text-decoration:underline">${esc(agence)}</a>${site}</p>
</td></tr></table></td></tr></table></body></html>`;
}

const brut = (lignes: string[], rows: [string, string][]) =>
  [...lignes, "", ...rows.map(([k, v]) => `${k} : ${v}`), "", "La Team Comm · L’agence créative au service du sport"].join("\n");

const valeur = (d: Demande, labels: string[]) =>
  labels.flatMap((l) => d.rows.filter(([k]) => k === l)).map(([k, v]) => [k, v.length > 40 ? v.slice(0, 38) + "…" : v] as [string, string]);

export type Mail = { to: string; replyTo?: string; subject: string; html: string; text: string };

/** Les deux e-mails d'une demande : notification à l'agence, accusé de réception au demandeur. base : adresse du site, pour les images. */
export function mails(d: Demande, agence: string, base?: string, quand = new Date()): [Mail, Mail] {
  base = base?.replace(/\/$/, "");
  const club = d.kind === "club";
  const prenom = d.nom.split(" ")[0] || d.nom;
  const qui = club ? `${d.club} (${d.nom})` : `${d.nom}, créateur`;
  const date = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Paris" }).format(quand);
  const sujet = `${club ? "Nouvelle demande" : "Nouvelle candidature"} : ${qui}`;

  // E-mail de l'agence : qui, quoi, et répondre en un clic.
  const agenceCorps =
    bloc(`${eyebrow(`${club ? "Demande club" : "Candidature créateur"} · ${esc(date)}`, club ? C.violet : C.bleu)}
${h1(esc(club ? d.club : d.nom))}
${p(`${esc(d.nom)} · <a href="mailto:${esc(d.email)}" style="color:${C.bleu}">${esc(d.email)}</a>`, "margin-bottom:24px")}
${cles(valeur(d, club ? ["Formule", "Durée d’engagement", "Sport"] : ["Ville ou secteur", "Statut", "Disponibilités"]))}
${bouton(`mailto:${d.email}?subject=${encodeURIComponent(`Re : ${club ? "votre demande" : "ta candidature"} · La Team Comm`)}`, `Répondre à ${esc(prenom)}`)}`, "36px 40px 8px") +
    bloc(recap(club ? "Détail de la demande" : "Détail de la candidature", d.rows), "28px 40px 36px");

  // Accusé de réception : merci, la suite, le récapitulatif, nos réalisations.
  const suite: [string, string][] = club
    ? [["Reçue", "Votre demande est arrivée chez nous."], ["Étude", "On prépare une réponse adaptée à votre club."], ["Échange", "20 minutes, au club ou en visio."]]
    : [["Reçue", "Ta candidature est arrivée chez nous."], ["Lecture", "On regarde ton travail avec attention."], ["Échange", "20 minutes pour faire connaissance."]];
  const intro = club
    ? [`La demande de <strong style="color:${C.blanc}">${esc(d.club)}</strong> est bien arrivée. Elle est entre les mains de l’équipe et sera traitée rapidement : on vous recontacte très vite pour parler de vos besoins.`]
    : ["Ta candidature est bien arrivée. On regarde chaque profil avec attention et on revient vers toi rapidement si ton travail correspond à ce qu’on cherche."];
  const vitrine = base
    ? bloc(`${eyebrow("En attendant")}
<p style="margin:0 0 16px;font:400 26px/1 ${DISPLAY};text-transform:uppercase;color:${C.blanc}">${club ? "Ce qu’on fait pour nos clubs" : "Ce que fait la team"}</p>
<img src="${esc(base)}/email/realisations.jpg" width="520" alt="Trois affiches réalisées pour l’AS Bischoffsheim : jour de match, match contre Illkirch-Graffenstaden, résultats du week-end" style="display:block;width:100%;max-width:520px;height:auto;border:0;border-radius:8px;margin-bottom:20px">
${bouton(club ? `${base}/#realisations` : `${base}/rejoindre`, club ? "Voir nos réalisations" : "Découvrir la team")}`, "8px 40px 36px")
    : "";
  const clientCorps =
    bloc(`${eyebrow(club ? "Demande reçue" : "Candidature reçue")}${h1(`Merci, ${esc(prenom)}.`)}${intro.map((t) => p(t)).join("")}`, "40px 40px 12px") +
    bloc(etapes(suite), "12px 40px 20px") +
    bloc(`${recap(club ? "Le récapitulatif de votre demande" : "Le récapitulatif de ta candidature", d.rows)}
${p(club ? "Un détail à ajouter ? Répondez simplement à cet e-mail." : "Un détail à ajouter ? Réponds simplement à cet e-mail.", "margin:18px 0 0;font-size:14px")}`, "20px 40px 28px") +
    vitrine;
  const titreClient = club ? "Nous avons bien reçu votre demande" : "Ta candidature est bien reçue";

  return [
    {
      to: agence, replyTo: d.email, subject: sujet,
      html: page({ preheader: `${d.nom} · ${d.email}`, base, agence, corps: agenceCorps }),
      text: brut([sujet, `Reçue le ${date}. Répondez à cet e-mail pour écrire à ${d.email}.`], d.rows),
    },
    {
      to: d.email, subject: `${titreClient} · La Team Comm`,
      html: page({ preheader: club ? "Votre demande sera traitée rapidement. Voici votre récapitulatif." : "On revient vers toi rapidement. Voici ton récapitulatif.", base, agence, corps: clientCorps }),
      text: brut([`Merci, ${prenom}.`, intro[0].replace(/<[^>]+>/g, ""), "", club ? "Le récapitulatif de votre demande :" : "Le récapitulatif de ta candidature :"], d.rows),
    },
  ];
}
