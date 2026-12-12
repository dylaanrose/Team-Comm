import type { ReactNode } from "react";

type Props = { id: string; n: string; label: string; title?: string; raised?: boolean; children: ReactNode };

export function Section({ id, n, label, title, raised, children }: Props) {
  return (
    <section id={id} className={`pad border-t border-line ${raised ? "bg-raised" : "bg-noir"}`}>
      <div className="wrap flex flex-wrap gap-x-12 gap-y-6">
        <div className="e sticky top-24 hidden h-fit flex-[0_0_170px] pt-3 md:block"><span className="text-bleu">{n}</span>&nbsp;&nbsp;{label}</div>
        <div className="min-w-0 flex-[999_1_min(560px,100%)]">
          {title && <h2 className="d h2 rv-title">{title}</h2>}
          {children}
        </div>
      </div>
    </section>
  );
}
