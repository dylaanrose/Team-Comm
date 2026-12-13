import assert from "node:assert/strict";
import test from "node:test";
import { lire, mails } from "./mail.ts";

test("demandes : validation, échappement, deux e-mails", () => {
  assert.deepEqual(lire({ type: "club", nom: "A", club: "B" }), { error: "Champ manquant : E-mail." });
  assert.deepEqual(lire({ type: "club", nom: "A", club: "B", email: "pas-un-mail" }), { error: "Adresse e-mail invalide." });
  assert.ok("error" in lire({ type: "createur", nom: "A", email: "a@b.fr" }));

  const d = lire({ type: "club", nom: "Léa <b>Roy</b>", club: "AS Test", email: "lea@club.fr", message: "Ligne 1\nLigne 2" });
  assert.ok(!("error" in d));
  const [agence, client] = mails(d, "agence@team.fr");
  assert.equal(agence.to, "agence@team.fr");
  assert.equal(agence.replyTo, "lea@club.fr");
  assert.equal(client.to, "lea@club.fr");
  assert.ok(!agence.html.includes("<b>Roy</b>") && agence.html.includes("&lt;b&gt;Roy&lt;/b&gt;"));
  assert.match(client.subject, /bien reçu/);

  const c = lire({ type: "createur", nom: "Léo", email: "leo@mail.fr", secteur: "Lyon", liens: "x", competences: ["Montage", "Photo"], dispo: "d", statut: "s", motivation: "m", majeur: "on" });
  assert.ok(!("error" in c) && c.rows.some(([k, v]) => k === "Compétences" && v === "Montage, Photo"));
});
