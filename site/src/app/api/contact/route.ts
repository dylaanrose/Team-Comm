import { lire, mails, type Mail } from "@/lib/mail";

// Envoi par Resend (https://resend.com), sans dépendance. Variables : voir .env.example.
async function envoyer(m: Mail, key: string, from: string) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: [m.to], reply_to: m.replyTo, subject: m.subject, html: m.html, text: m.text }),
  });
  if (!r.ok) throw new Error(`Resend ${r.status} : ${await r.text()}`);
}

// ponytail: pas de limite de débit, seulement le champ piège ; ajouter un rate limit (Vercel Firewall) si le spam arrive.
export async function POST(request: Request) {
  const data = await request.json().catch(() => null);
  if (!data || typeof data !== "object") return Response.json({ error: "Requête invalide." }, { status: 400 });
  if (data.site) return Response.json({ ok: true }); // champ piège rempli : robot, on ignore sans le dire

  const d = lire(data);
  if ("error" in d) return Response.json({ error: d.error }, { status: 400 });

  const { RESEND_API_KEY: key, SITE_URL: site } = process.env;
  const agence = process.env.MAIL_AGENCE || "studio@lateamcomm.fr";
  const from = process.env.MAIL_FROM || "La Team Comm <studio@lateamcomm.fr>";
  const [pourAgence, pourClient] = mails(d, agence, site ? `${site.replace(/\/$/, "")}/brand/logo-email.png` : undefined);

  if (!key) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] envoi non configuré, demande reçue :", pourAgence.subject);
      return Response.json({ ok: true, demo: true });
    }
    console.error("[contact] RESEND_API_KEY manquant");
    return Response.json({ error: "L’envoi n’est pas encore configuré." }, { status: 503 });
  }

  try {
    await envoyer(pourAgence, key, from);
  } catch (e) {
    console.error("[contact] notification agence :", e);
    return Response.json({ error: "L’envoi n’a pas abouti." }, { status: 502 });
  }
  // L'agence a la demande : un échec de l'accusé de réception ne doit pas faire croire au client que rien n'est parti.
  await envoyer(pourClient, key, from).catch((e) => console.error("[contact] accusé de réception :", e));
  return Response.json({ ok: true });
}
