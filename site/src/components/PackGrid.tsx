"use client";
import type { CSSProperties } from "react";
import type { Pack } from "@/content/site";
import { discounted, engagements, euro, offOf } from "@/lib/price";
import { PickLink, usePack } from "./PackContext";
import { RollingNumber } from "./RollingNumber";
import { Segmented } from "./Segmented";

export const CheckList = ({ items, className = "" }: { items: string[]; className?: string }) => (
  <ul className={`border-b border-line text-base ${className}`}>
    {items.map((t, i) => <li key={t} className="border-t border-line py-2.5" style={{ "--i": i } as CSSProperties}>{t}</li>)}
  </ul>
);

export const engagementOptions = engagements.map((e) => [e.id, e.off ? <>{e.label} <span className="whitespace-nowrap">−{e.off}&nbsp;%</span></> : e.label] as const);

/** `engagement` : affiche le choix de durée et applique sa remise aux tarifs mensuels. */
export function PackGrid({ packs, note, engagement }: { packs: Pack[]; note: string; engagement?: boolean }) {
  const ctx = usePack();
  const off = engagement ? offOf(ctx.engagement) : 0;
  return (
    <>
      {engagement && (
        <div className="mt-8 flex flex-col items-center">
          <div className="e mb-3">Durée d’engagement</div>
          <Segmented label="Durée d’engagement" options={engagementOptions} value={ctx.engagement} onChange={ctx.setEngagement} />
        </div>
      )}
      <div className="mt-11 grid border-t border-r border-b border-t-blanc border-r-line border-b-line lg:grid-cols-3">
        {packs.map((p, i) => {
          const monthly = p.unit === "par mois";
          const price = monthly ? discounted(p.price, off) : p.price;
          return (
            <article key={p.name} className="pack pop flex flex-col px-7 py-8 max-[999px]:border-t max-[999px]:border-t-line" data-focus data-featured={p.featured} style={{ "--i": i } as CSSProperties}>
              <div className="e text-bleu!">{p.tag}</div>
              <h3 className="d mt-2.5 text-[44px]">{p.name}</h3>
              <div className="d mt-4.5 text-[clamp(72px,6.6vw,96px)]"><RollingNumber value={price} onView /></div>
              <div className="text-[15px] text-muted">{p.unit}{price !== p.price && <>, au lieu de <s>{euro(p.price)}</s></>}</div>
              <p className="mt-4.5 text-base text-muted">{p.text}</p>
              <CheckList items={p.items} className="mt-5 mb-8" />
              <div className="mt-auto"><PickLink pack={p.pick} variant={p.featured ? "bleu" : "line"}>{p.cta}</PickLink></div>
            </article>
          );
        })}
      </div>
      <p className="mt-6 text-center text-[15px] text-muted">{note}</p>
    </>
  );
}
