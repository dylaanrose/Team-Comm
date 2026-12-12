import type { CSSProperties } from "react";

export function Steps({ items }: { items: { title: string; text: string }[] }) {
  return (
    <div className="mt-12">
      <div className="rule h-px bg-blanc" />
      <ol className="steps">
        {items.map((s, i) => (
          <li key={s.title} className="step" style={{ "--i": i } as CSSProperties}>
            <div className="e text-bleu!">Étape 0{i + 1}</div>
            <h3 className="d mt-3 text-4xl">{s.title}</h3>
            <p className="mt-2.5 text-base text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
