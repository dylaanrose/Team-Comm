"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type { Row } from "@/content/site";

/** Lignes titre + texte. La ligne survolée, ou au centre de l'écran, choisit la photo. */
export function RowList({ rows }: { rows: Row[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="mt-10 grid gap-x-14 gap-y-8 min-[68.75rem]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="top-24 h-fit overflow-hidden rounded-md min-[68.75rem]:sticky" data-focus>
        <div className="relative aspect-3/2 min-[68.75rem]:aspect-4/5">
          {rows.map((r, i) => r.photo && (
            <div key={r.title} className="stack-photo absolute inset-0" data-active={i === active} aria-hidden={i !== active}>
              <Image src={r.photo.src} alt={r.photo.alt} fill sizes="(min-width: 1100px) 420px, 92vw" className="object-cover" />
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
          </motion.div>
        ))}
      </div>
    </div>
  );
}
