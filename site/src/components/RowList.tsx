"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Photo, Row } from "@/content/site";
import { LazyVideo } from "./LazyVideo";

function Media({ p, sizes }: { p: Photo; sizes: string }) {
  return p.video
    ? <>{/* vidéo verticale montrée entière, son image floutée remplit les côtés */}
        <Image src={p.src} alt="" fill sizes={sizes} className="scale-110 object-cover opacity-60 blur-2xl" />
        <LazyVideo src={p.video} poster={p.src} className="relative size-full object-contain" /><span className="sr-only">{p.alt}</span></>
    : <Image src={p.src} alt={p.alt} fill sizes={sizes} className={p.contain ? "object-contain object-top" : "object-cover"} />;
}

/** Lignes titre + texte. Sur grand écran, la ligne survolée, ou au centre de l'écran, choisit la photo du cadre fixe ;
 *  sur mobile, chaque ligne porte sa photo, dans son propre format. */
export function RowList({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-10 grid gap-x-14 gap-y-8 min-[68.75rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="top-24 hidden h-fit overflow-hidden rounded-md min-[68.75rem]:sticky min-[68.75rem]:block" data-focus>
        <div className="relative aspect-4/5">
          {rows.map((r, i) => r.photo && (
            <div key={r.title} className="stack-photo absolute inset-0" data-active={i === active} aria-hidden={i !== active}>
              <Media p={r.photo} sizes="40vw" />
            </div>
          ))}
        </div>
      </div>
      <div className="border-b border-line">
        {rows.map((r, i) => (
          <motion.div key={r.title} className="row" data-active={i === active}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onViewportEnter={() => setActive(i)} viewport={{ margin: "-48% 0px -48% 0px" }}>
            <h3 className="d relative text-[34px] leading-none!">{r.title}</h3>
            <p className="mt-2.5 max-w-[60ch] text-muted">{r.text}</p>
            {r.photo && (
              <div className="relative mt-5 max-w-[560px] overflow-hidden rounded-md min-[68.75rem]:hidden" style={{ aspectRatio: r.photo.ratio ?? "3/2" }}>
                <Media p={r.photo} sizes="92vw" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
