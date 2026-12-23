"use client";
import { useRef, useState, type FormEvent } from "react";
import { contact, packOptions, type PackName } from "@/content/site";
import { envoyer } from "@/lib/envoi";
import { engagements, type Engagement } from "@/lib/price";
import { usePack } from "./PackContext";
import { Section } from "./Section";
import { SkewButton } from "./SkewButton";

const required: Record<string, string> = { nom: "Indiquez votre nom.", club: "Indiquez le nom du club.", email: "Indiquez votre e-mail." };
type Errors = Partial<Record<string, string>>;

export function Contact({ n }: { n: string }) {
  const { pack, message, engagement, setPack, setMessage, setEngagement } = usePack();
  const monthly = packOptions.find((o) => o.value === pack)?.monthly;
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [fail, setFail] = useState("");
  const [values, setValues] = useState({ nom: "", club: "", email: "", sport: "" });
  const status = useRef<HTMLDivElement>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const next: Errors = {};
    for (const name of Object.keys(required)) {
      const el = form.elements.namedItem(name) as HTMLInputElement;
      if (!el.value.trim()) next[name] = required[name];
      else if (!el.validity.valid) next[name] = "Cet e-mail semble incomplet. Exemple : prenom@club.fr";
    }
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) return (form.elements.namedItem(first) as HTMLInputElement).focus();
    setSending(true);
    const err = await envoyer("club", form);
    setSending(false);
    setFail(err ?? "");
    if (err) return;
    setSent(true);
    requestAnimationFrame(() => status.current?.focus());
  };

  const input = (name: keyof typeof values, label: string, props: React.ComponentProps<"input"> = {}) => (
    <label className="field flex-[1_1_200px]">
      {label}
      <input name={name} value={values[name]} onChange={(e) => { setValues({ ...values, [name]: e.target.value }); if (errors[name]) setErrors({ ...errors, [name]: undefined }); }}
        aria-invalid={!!errors[name]} aria-describedby={errors[name] ? `${name}-erreur` : undefined} required={name in required} {...props} />
      {errors[name] && <span id={`${name}-erreur`} className="field-error">{errors[name]}</span>}
    </label>
  );

  return (
    <Section id="contact" n={n} label="Contact" raised>
      <div className="mx-auto max-w-[760px]">
        <div className="text-center">
          <h2 className="d rv-title mt-5 text-[clamp(56px,7vw,104px)] leading-[.86]!">On en parle&nbsp;?</h2>
          <p className="mx-auto mt-5 max-w-[460px] text-muted">20 minutes au club ou en visio. Nous venons avec l’affiche de votre prochain match, à vos couleurs.</p>
          <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 text-[15px]">
            <span className="font-semibold">{contact.names}</span>
            <a className="text-muted hover:text-blanc" href={`tel:+33${contact.tel.replace(/\s/g, "").slice(1)}`}>{contact.tel}</a>
            <a className="text-muted hover:text-blanc" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a className="text-muted hover:text-blanc" href={contact.instagram} target="_blank" rel="noopener">Instagram @lateamcomm</a>
          </div>
        </div>
        <div className="mt-11 border-t border-line pt-10">
          {sent ? (
            <div ref={status} tabIndex={-1} role="status" className="pop flex flex-col items-center gap-3 text-center outline-none">
              <div className="d text-[64px] text-bleu">C’est noté.</div>
              <p>Nous revenons vers vous rapidement pour fixer un rendez-vous au club.</p>
              <p className="text-[15px] text-muted">Un e-mail de confirmation vient de partir à votre adresse.</p>
              <SkewButton type="button" variant="line" onClick={() => setSent(false)}>Modifier ma demande</SkewButton>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="relative flex flex-col gap-4.5">
              <input name="site" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] size-px" />
              <div className="flex flex-wrap gap-4.5">{input("nom", "Votre nom", { autoComplete: "name" })}{input("club", "Votre club", { autoComplete: "organization" })}</div>
              <div className="flex flex-wrap gap-4.5">{input("email", "E-mail", { type: "email", autoComplete: "email" })}{input("sport", "Sport (facultatif)")}</div>
              <label className="field">Formule qui vous intéresse
                <select name="formule" value={pack} onChange={(e) => setPack(e.target.value as PackName | "")}>
                  <option value="">Je ne sais pas encore</option>
                  {packOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </label>
              {monthly && (
                <label className="field">Durée d’engagement
                  <select name="engagement" value={engagement} onChange={(e) => setEngagement(e.target.value as Engagement)}>
                    {engagements.map((e) => <option key={e.id} value={e.id}>{e.label}{e.off ? `, −${e.off}\u00a0%` : ", sans remise"}</option>)}
                  </select>
                </label>
              )}
              <label className="field">Votre message (facultatif)
                <textarea name="message" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
                <SkewButton type="submit" arrow disabled={sending}>{sending ? "Envoi…" : "Envoyer ma demande"}</SkewButton>
                {fail && <p role="alert" className="field-error w-full text-center">{fail} Vous pouvez aussi nous écrire&nbsp;: {contact.direct}</p>}
              </div>
            </form>
          )}
        </div>
      </div>
    </Section>
  );
}
