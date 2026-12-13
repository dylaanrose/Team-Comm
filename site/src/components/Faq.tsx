export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto mt-9 max-w-[880px] border-b border-line">
      {items.map((f) => (
        <details key={f.q} className="border-t border-line">
          <summary className="flex min-h-18 cursor-pointer items-center justify-between gap-4 py-3 text-[19px] leading-snug font-semibold">
            <span>{f.q}</span>
            <span className="chev flex-none text-3xl leading-none text-bleu" aria-hidden="true">+</span>
          </summary>
          <p className="max-w-[68ch] pb-6 text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
