"use client";
import { useRef, useState, type FormEvent } from "react";
import { delaiReponse } from "@/content/site";
import { Section } from "./Section";
import { SkewButton } from "./SkewButton";

const skills = ["Tournage", "Montage", "Photo", "Visuels (Canva, Photoshop…)", "Motion design", "Face caméra"];
type Errors = Partial<Record<string, string>>;

export function Candidature({ n }: { n: string }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const status = useRef<HTMLDivElement>(null);

  // Démonstration : rien n'est transmis. Brancher l'envoi ici, comme pour le formulaire des clubs.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fields = Array.from(form.elements) as HTMLInputElement[];
    const next: Errors = {};
    for (const el of fields) {
      if (!el.dataset.msg || el.validity.valid) continue;
      next[el.name] = el.validity.valueMissing ? el.dataset.msg : "Cet e-mail semble incomplet. Exemple : prenom@mail.fr";
    }
    if (!form.querySelector("[name=competences]:checked")) next.competences = "Coche au moins une compétence.";
    setErrors(next);
    const first = fields.find((el) => next[el.name]);
    if (first) return first.focus();
    setSent(true);
    requestAnimationFrame(() => status.current?.focus());
  };

  /** Attributs d'accessibilité et message d'erreur d'un champ. */
  const a = (name: string, msg?: string) => ({
    name, "data-msg": msg, required: !!msg,
    "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-erreur` : undefined,
    onInput: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const err = (name: string) => errors[name] && <span id={`${name}-erreur`} className="field-error">{errors[name]}</span>;

  return (
    <Section id="candidature" n={n} label="Candidature" raised>
      <div className="flex flex-wrap gap-x-18 gap-y-10">
        <div className="min-w-0 flex-[1_1_300px]">
          <h2 className="d rv-title text-[clamp(64px,8.4vw,128px)] leading-[.86]!">À toi de jouer.</h2>
          <p className="mt-6 max-w-[420px] text-muted">On lit chaque candidature et on répond à toutes sous {delaiReponse}. Pas de place dans ton secteur pour l’instant&nbsp;? On garde ton profil pour la suite.</p>
        </div>
        <div className="min-w-0 flex-[1.3_1_min(360px,100%)]">
          {sent ? (
            <div ref={status} tabIndex={-1} role="status" className="pop flex flex-col items-start gap-3 outline-none">
              <div className="d text-[64px] text-bleu">Candidature reçue.</div>
              <p>Si ton travail correspond à ce qu’on cherche, on t’appelle sous {delaiReponse} pour un échange de 20 minutes.</p>
              <p className="text-[15px] text-muted">Maquette&nbsp;: l’envoi réel sera branché à la mise en ligne.</p>
              <SkewButton type="button" variant="line" onClick={() => setSent(false)}>Modifier ma candidature</SkewButton>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="flex flex-col gap-4.5">
              <div className="flex flex-wrap gap-4.5">
                <label className="field flex-[1_1_200px]">Prénom et nom<input {...a("nom", "Indique ton prénom et ton nom.")} autoComplete="name" />{err("nom")}</label>
                <label className="field flex-[1_1_200px]">E-mail<input {...a("email", "Indique ton e-mail.")} type="email" autoComplete="email" />{err("email")}</label>
              </div>
              <div className="flex flex-wrap gap-4.5">
                <label className="field flex-[1_1_200px]">Ville ou secteur<input {...a("secteur", "Indique ta ville ou ton secteur.")} autoComplete="address-level2" />{err("secteur")}</label>
                <label className="field flex-[1_1_200px]">Club(s) suivi(s) et sport (facultatif)<input {...a("clubs")} /></label>
              </div>
              <label className="field">Liens vers ton travail
                <input {...a("liens", "Ajoute au moins un lien vers ce que tu as publié.")} placeholder="Instagram, TikTok, YouTube, portfolio…" />{err("liens")}
              </label>
              <fieldset className="flex flex-col gap-2 text-sm font-semibold">
                <legend className="mb-2">Ce que tu sais faire</legend>
                <div className="flex flex-wrap gap-2.5">
                  {skills.map((s) => (
                    <label key={s} className="chip"><input type="checkbox" name="competences" value={s}
                      aria-describedby={errors.competences ? "competences-erreur" : undefined}
                      onChange={() => errors.competences && setErrors({ ...errors, competences: undefined })} />{s}</label>
                  ))}
                </div>
                {err("competences")}
              </fieldset>
              <div className="flex flex-wrap gap-4.5">
                <label className="field flex-[1_1_200px]">Disponibilités
                  <select {...a("dispo", "Choisis tes disponibilités.")} defaultValue="">
                    <option value="" disabled>Choisis</option>
                    <option>Les week-ends de match</option>
                    <option>Quelques soirs en semaine</option>
                    <option>Week-ends et semaine</option>
                  </select>{err("dispo")}
                </label>
                <label className="field flex-[1_1_200px]">Statut
                  <select {...a("statut", "Choisis ton statut.")} defaultValue="">
                    <option value="" disabled>Choisis</option>
                    <option>Micro-entrepreneur</option>
                    <option>Pas encore, je compte le créer</option>
                    <option>Autre statut</option>
                  </select>{err("statut")}
                </label>
              </div>
              <label className="field">Ton matériel (facultatif)<input {...a("materiel")} placeholder="Téléphone, appareil photo, micro, logiciel de montage…" /></label>
              <label className="field">Pourquoi la team&nbsp;?
                <textarea {...a("motivation", "Dis-nous en quelques mots pourquoi tu veux nous rejoindre.")} rows={4} />{err("motivation")}
              </label>
              <div className="flex flex-col gap-2">
                <label className="chip self-start"><input type="checkbox" {...a("majeur", "Il faut avoir 18 ans ou plus pour rejoindre la team.")} />J’ai 18 ans ou plus</label>
                {err("majeur")}
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                <SkewButton type="submit" arrow>Envoyer ma candidature</SkewButton>
                <span className="text-sm text-muted">Maquette&nbsp;: rien n’est encore envoyé.</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
