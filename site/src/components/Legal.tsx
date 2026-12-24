import type { ReactNode } from "react";
import type { Entreprise } from "@/content/legal";
import { Slashes } from "./Hero";

export type Article = { title: string; body: ReactNode };

/** Page de texte juridique : titre, date, puis articles numérotés (titre à gauche, texte à droite). */
export function Legal({ title, updated, intro, articles }: { title: string; updated: string; intro: ReactNode; articles: Article[] }) {
  return (
    <article className="pad">
      <div className="wrap max-w-[1120px]!">
        <div className="flex items-center gap-3.5"><Slashes /><span className="e text-bleu!">Informations légales</span></div>
        <h1 className="d mt-6 text-[clamp(44px,7vw,104px)]">{title}</h1>
        <p className="mt-5 text-sm text-muted">Dernière mise à jour&nbsp;: {updated}</p>
        <div className="legal mt-8">{intro}</div>
        <div className="mt-12">
          {articles.map((a, i) => (
            <section key={a.title} className="grid gap-x-12 gap-y-5 border-t border-line py-9 md:grid-cols-[minmax(0,4fr)_minmax(0,9fr)]">
              <h2 className="d text-[clamp(28px,2.6vw,36px)] leading-none!"><span className="text-bleu">{String(i + 1).padStart(2, "0")}</span>&nbsp;&nbsp;{a.title}</h2>
              <div className="legal">{a.body}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}

/** Bloc d'identité d'une des deux entreprises. */
export function Identite({ e }: { e: Entreprise }) {
  return (
    <p>
      <strong>{e.personne} EI</strong>, entreprise individuelle sous le régime de la micro-entreprise, nom commercial <strong>{e.nom}</strong><br />
      {e.adresse}<br />
      {e.immatriculation}<br />
      {e.tva}<br />
      <a href={`tel:+33${e.tel.replace(/\s/g, "").slice(1)}`}>{e.tel}</a> · <a href={`mailto:${e.email}`}>{e.email}</a>
    </p>
  );
}
