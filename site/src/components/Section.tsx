import type { ReactNode } from "react";

type Props = { id: string; n: string; label: string; title?: string; raised?: boolean; light?: boolean; children: ReactNode };

/** Section centrée : repère et titre dans l'axe, contenu en dessous. `light` : fond clair, texte noir. */
export function Section({ id, n, label, title, raised, light, children }: Props) {
  return (
    <section id={id} className={`pad border-t border-line ${light ? "light bg-noir" : raised ? "bg-raised" : "bg-noir"}`}>
      <div className="wrap">
        <div className="mx-auto flex max-w-[920px] flex-col items-center text-center">
          <div className="e"><span className="text-bleu">{n}</span>&nbsp;&nbsp;{label}</div>
          {title && <h2 className="d h2 rv-title mt-5">{title}</h2>}
        </div>
        {children}
      </div>
    </section>
  );
}
