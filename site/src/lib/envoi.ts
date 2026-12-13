/** Envoie un formulaire à /api/contact. Les cases cochées d'un même nom deviennent une liste. Renvoie un message d'erreur, ou null. */
export async function envoyer(type: "club" | "createur", form: HTMLFormElement): Promise<string | null> {
  const fd = new FormData(form);
  const data: Record<string, unknown> = { type };
  for (const k of new Set(fd.keys())) {
    const v = fd.getAll(k).map(String);
    data[k] = k !== "majeur" && form.querySelector(`[type=checkbox][name="${k}"]`) ? v : v[0];
  }
  try {
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
    if (r.ok) return null;
    return ((await r.json().catch(() => null)) as { error?: string } | null)?.error ?? "L’envoi n’a pas abouti.";
  } catch {
    return "Pas de connexion. Vérifiez votre réseau et réessayez.";
  }
}
