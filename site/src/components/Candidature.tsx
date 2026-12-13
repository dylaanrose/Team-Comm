"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { choixCandidature as choix, contact, delaiReponse } from "@/content/site";
import { envoyer } from "@/lib/envoi";
import { Section } from "./Section";
import { SkewButton } from "./SkewButton";

const steps = ["Qui es-tu ?", "Montre-nous ton travail", "Ce que tu sais faire", "Ton matériel", "Pour finir"];
type Errors = Partial<Record<string, string>>;

/** Formulaire en étapes : une question par écran, Entrée pour continuer. */
export function Candidature({ n }: { n: string }) {
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const status = useRef<HTMLDivElement>(null);
  const moved = useRef(false);
  const last = step === steps.length - 1;

  // Après un changement d'étape (pas au chargement), le focus va au premier champ.
  useEffect(() => {
    if (moved.current) form.current?.querySelector<HTMLElement>(`[data-step="${step}"] :is(input, select, textarea)`)?.focus();
  }, [step]);

  const go = (to: number) => { moved.current = true; setErrors({}); setStep(to); };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const scope = e.currentTarget.querySelector(`[data-step="${step}"]`)!;
    const fields = Array.from(scope.querySelectorAll<HTMLInputElement>("input, select, textarea"));
    const next: Errors = {};
    for (const el of fields) {
      if (!el.dataset.msg || el.validity.valid) continue;
      next[el.name] = el.validity.valueMissing ? el.dataset.msg : "Cet e-mail semble incomplet. Exemple : prenom@mail.fr";
    }
    if (scope.querySelector("[name=competences]") && !scope.querySelector("[name=competences]:checked")) next.competences = "Coche au moins une compétence.";
    setErrors(next);
    const first = fields.find((el) => next[el.name]);
    if (first) return first.focus();
    if (!last) return go(step + 1);
    setSending(true);
    const err = await envoyer("createur", e.currentTarget);
    setSending(false);
    setFail(err ?? "");
    if (err) return;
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
  const chips = (name: string, items: string[]) => (
    <div className="flex flex-wrap justify-center gap-2.5">
      {items.map((s) => (
        <label key={s} className="chip"><input type="checkbox" name={name} value={s}
          aria-describedby={errors[name] ? `${name}-erreur` : undefined}
          onChange={() => errors[name] && setErrors({ ...errors, [name]: undefined })} />{s}</label>
      ))}
    </div>
  );
  const etape = (i: number, children: React.ReactNode) => (
    <fieldset data-step={i} hidden={step !== i} className="step-in flex flex-col gap-4.5">
      <legend className="d mb-5 w-full text-center text-[clamp(34px,3.4vw,48px)]">{steps[i]}</legend>
      {children}
    </fieldset>
  );

  return (
    <Section id="candidature" n={n} label="Candidature" raised>
      <div className="mx-auto max-w-[760px]">
        <div className="text-center">
          <h2 className="d rv-title mt-5 text-[clamp(52px,6.4vw,96px)] leading-[.86]!">À toi de jouer.</h2>
          <p className="mx-auto mt-5 max-w-[440px] text-muted">Cinq étapes, trois minutes. On lit chaque candidature et on répond à toutes sous {delaiReponse}.</p>
        </div>
        <div className="mt-11 border-t border-line pt-10">
          {sent ? (
            <div ref={status} tabIndex={-1} role="status" className="pop flex flex-col items-center gap-3 text-center outline-none">
              <div className="d text-[64px] text-bleu">Candidature reçue.</div>
              <p>Si ton travail correspond à ce qu’on cherche, on t’appelle sous {delaiReponse} pour un échange de 20 minutes.</p>
              <p className="text-[15px] text-muted">Un e-mail de confirmation vient de partir à ton adresse.</p>
              <SkewButton type="button" variant="line" onClick={() => setSent(false)}>Modifier ma candidature</SkewButton>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} noValidate className="relative">
              <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
              <div className="mb-8">
                <div className="e text-center text-bleu!" aria-live="polite">Étape {step + 1} sur {steps.length}</div>
                <div className="mt-3 h-1 bg-line">
                  <div className="h-full origin-left bg-(image:--degrade) transition-transform duration-500 ease-out" style={{ transform: `scaleX(${(step + 1) / steps.length})` }} />
                </div>
              </div>

              {etape(0, <>
                <label className="field">Prénom et nom<input {...a("nom", "Indique ton prénom et ton nom.")} autoComplete="name" />{err("nom")}</label>
                <label className="field">E-mail<input {...a("email", "Indique ton e-mail.")} type="email" autoComplete="email" />{err("email")}</label>
                <label className="field">Ville ou secteur<input {...a("secteur", "Indique ta ville ou ton secteur.")} autoComplete="address-level2" />{err("secteur")}</label>
              </>)}

              {etape(1, <>
                <label className="field">Liens vers ce que tu as publié
                  <input {...a("liens", "Ajoute au moins un lien vers ce que tu as publié.")} placeholder="Instagram, TikTok, YouTube, portfolio…" />{err("liens")}
                </label>
                <label className="field">Club(s) que tu suis déjà, et sport (facultatif)<input {...a("clubs")} placeholder="Ex. : US Village, football" /></label>
              </>)}

              {etape(2, <>
                {chips("competences", choix.competences)}
                {err("competences")}
              </>)}

              {etape(3, <>
                <div role="group" aria-label="Matériel"><div className="e mb-3 text-center">Matériel</div>{chips("materiel", choix.materiel)}</div>
                <div role="group" aria-label="Logiciels" className="mt-3"><div className="e mb-3 text-center">Logiciels</div>{chips("logiciels", choix.logiciels)}</div>
                <label className="field mt-3">Autre chose&nbsp;? (facultatif)<input {...a("materiel_autre")} placeholder="Un autre logiciel, un objectif, une carte son…" /></label>
              </>)}

              {etape(4, <>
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
                <label className="field">Pourquoi la team&nbsp;?
                  <textarea {...a("motivation", "Dis-nous en quelques mots pourquoi tu veux nous rejoindre.")} rows={3} />{err("motivation")}
                </label>
                <div className="flex flex-col items-center gap-2">
                  <label className="chip self-center"><input type="checkbox" {...a("majeur", "Il faut avoir 18 ans ou plus pour rejoindre la team.")} />J’ai 18 ans ou plus</label>
                  {err("majeur")}
                </div>
              </>)}

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-4 gap-y-3">
                {step > 0 && <SkewButton type="button" variant="line" onClick={() => go(step - 1)}>Retour</SkewButton>}
                <SkewButton type="submit" arrow disabled={sending}>{sending ? "Envoi…" : last ? "Envoyer ma candidature" : "Continuer"}</SkewButton>
                {!last && <span className="text-sm text-muted max-md:hidden">ou appuie sur Entrée ↵</span>}
                {fail && <p role="alert" className="field-error w-full text-center">{fail} Tu peux aussi nous écrire&nbsp;: {contact.direct}</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
