"use client";
import { useState } from "react";
import { servicesSurMesure, type Service } from "@/content/site";
import { usePack } from "./PackContext";
import { SkewLink } from "./SkewButton";

const MAX = 12;
const all = servicesSurMesure.flatMap((c) => c.items);

/** Le message envoyé avec la demande : une ligne par service choisi. */
export const resume = (q: Record<string, number>) =>
  all.filter((s) => q[s.name]).map((s) => (s.once ? `– ${s.name}` : `– ${q[s.name]} × ${s.name} par mois`)).join("\n");

function Ligne({ s, n, set }: { s: Service; n: number; set: (n: number) => void }) {
  return (
    <li className="flex items-center justify-between gap-4 border-t border-line py-3.5" data-on={n > 0}>
      <div className="min-w-0">
        <div className="font-semibold">{s.name}</div>
        <div className="text-sm text-muted">{s.hint}</div>
      </div>
      {s.once ? (
        <label className="chip flex-none"><input type="checkbox" checked={n > 0} onChange={(e) => set(e.target.checked ? 1 : 0)} />Ajouter<span className="sr-only"> {s.name}</span></label>
      ) : (
        <div className="stepper flex flex-none items-center" role="group" aria-label={`${s.name}, par mois`}>
          <button type="button" onClick={() => set(n - 1)} disabled={n === 0} aria-label={`Retirer : ${s.name}`}>−</button>
          <output aria-live="polite" className="d w-10 text-center text-[28px]">{n}</output>
          <button type="button" onClick={() => set(n + 1)} disabled={n === MAX} aria-label={`Ajouter : ${s.name}`}>+</button>
        </div>
      )}
    </li>
  );
}

export function PackBuilder() {
  const { setPack, setMessage } = usePack();
  const [q, setQ] = useState<Record<string, number>>({});
  const set = (name: string) => (n: number) => setQ({ ...q, [name]: Math.max(0, Math.min(MAX, n)) });
  const choisis = all.filter((s) => q[s.name]);
  const parMois = all.filter((s) => !s.once).reduce((t, s) => t + (q[s.name] ?? 0), 0);
  const demander = () => {
    setPack("Pack sur mesure");
    setMessage(`Bonjour, voici le pack que nous aimerions :\n${resume(q)}`);
  };

  return (
    <>
      <p className="mx-auto mt-5 max-w-[60ch] text-center text-muted">Choisissez les contenus et leur nombre par mois. Nous vous répondons avec un devis précis, au plus près de vos besoins.</p>
      <div className="mt-11 grid gap-x-14 gap-y-10 md:grid-cols-2">
        {servicesSurMesure.map((c) => (
          <div key={c.title}>
            <h3 className="d text-[34px]">{c.title}</h3>
            <ul className="mt-3 border-b border-line">
              {c.items.map((s) => <Ligne key={s.name} s={s} n={q[s.name] ?? 0} set={set(s.name)} />)}
            </ul>
          </div>
        ))}
      </div>
      <div className="sticky bottom-4 z-10 mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border border-line bg-surface px-6 py-5 text-center">
        <div aria-live="polite">
          <span className="d text-[32px] leading-none!">{choisis.length ? `${parMois} contenu${parMois > 1 ? "s" : ""} par mois` : "Votre pack est vide"}</span>
          <span className="block text-sm text-muted">{choisis.length ? `${choisis.length} service${choisis.length > 1 ? "s" : ""} choisi${choisis.length > 1 ? "s" : ""}, devis sur mesure` : "Ajoutez au moins un service"}</span>
        </div>
        {choisis.length > 0
          ? <SkewLink href="#contact" arrow onClick={demander}>Demander mon devis</SkewLink>
          : <span className="btn pointer-events-none opacity-40" aria-hidden="true">Demander mon devis</span>}
      </div>
    </>
  );
}
