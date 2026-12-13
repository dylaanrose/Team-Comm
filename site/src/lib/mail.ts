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

/** Gabarit commun : bandeau noir, filet en dégradé, corps clair. */
function gabarit(titre: string, paragraphes: string[], rows: [string, string][], logo?: string) {
  const tete = logo
    ? `<img src="${esc(logo)}" width="120" alt="La Team Comm" style="display:block;border:0">`
    : `<span style="font:700 22px/1 Arial,sans-serif;letter-spacing:2px;color:#f5f5f5">LA TEAM COMM</span>`;
  const table = rows.map(([k, v]) =>
    `<tr><td style="padding:10px 14px 10px 0;border-top:1px solid #e2e2e8;color:#4a4a58;font-size:14px;vertical-align:top;white-space:nowrap">${esc(k)}</td>` +
    `<td style="padding:10px 0;border-top:1px solid #e2e2e8;font-size:15px;white-space:pre-line">${esc(v)}</td></tr>`).join("");
  return `<!doctype html><html lang="fr"><body style="margin:0;background:#ececf1">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#ececf1;padding:24px 12px"><tr><td align="center">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;font-family:Arial,Helvetica,sans-serif;color:#0a0a0a">
<tr><td style="background:#0a0a0a;padding:24px 32px">${tete}</td></tr>
<tr><td style="height:4px;background:#7b3cff;background-image:linear-gradient(90deg,#7b3cff,#00b3ff);font-size:0;line-height:0">&nbsp;</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 18px;font:700 24px/1.25 Arial,sans-serif;text-transform:uppercase">${esc(titre)}</h1>
${paragraphes.map((p) => `<p style="margin:0 0 14px;font-size:16px;line-height:1.6">${p}</p>`).join("")}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:18px;border-bottom:1px solid #e2e2e8">${table}</table>
</td></tr>
<tr><td style="padding:20px 32px;background:#0a0a0a;color:#a3a3b2;font-size:13px">La Team Comm · L’agence créative au service du sport</td></tr>
</table></td></tr></table></body></html>`;
}

const brut = (titre: string, paragraphes: string[], rows: [string, string][]) =>
  [titre.toUpperCase(), "", ...paragraphes.map((p) => p.replace(/<[^>]+>/g, "")), "", ...rows.map(([k, v]) => `${k} : ${v}`), "", "La Team Comm"].join("\n");

export type Mail = { to: string; replyTo?: string; subject: string; html: string; text: string };

/** Les deux e-mails d'une demande : notification à l'agence, accusé de réception au demandeur. */
export function mails(d: Demande, agence: string, logo?: string): [Mail, Mail] {
  const prenom = esc(d.nom.split(" ")[0] || d.nom);
  const club = d.kind === "club";
  const qui = club ? `${d.club} (${d.nom})` : `${d.nom}, créateur`;
  const pAgence = [`Nouvelle ${club ? "demande" : "candidature"} reçue depuis le site. Répondez directement à cet e-mail pour écrire à ${esc(d.email)}.`];
  const titreClient = club ? "Nous avons bien reçu votre demande" : "Ta candidature est bien reçue";
  const pClient = club
    ? [`Bonjour ${prenom},`, `Merci pour votre message. Nous avons bien reçu la demande de ${esc(d.club)} : elle sera traitée dans les plus brefs délais.`, "Nous vous recontactons très vite pour parler de vos besoins et fixer un échange de 20 minutes, au club ou en visio.", "Voici le récapitulatif de votre demande :"]
    : [`Salut ${prenom},`, "Merci pour ta candidature, on l’a bien reçue. On regarde chaque profil avec attention.", "Si ton travail correspond à ce qu’on cherche, on te recontacte rapidement pour un échange de 20 minutes.", "Voici le récapitulatif de ta candidature :"];
  return [
    { to: agence, replyTo: d.email, subject: `${club ? "Nouvelle demande" : "Nouvelle candidature"} : ${qui}`, html: gabarit(club ? "Nouvelle demande" : "Nouvelle candidature", pAgence, d.rows, logo), text: brut("Nouvelle demande", pAgence, d.rows) },
    { to: d.email, subject: `${titreClient} · La Team Comm`, html: gabarit(titreClient, pClient, d.rows, logo), text: brut(titreClient, pClient, d.rows) },
  ];
}
