"use client";
// Aperçu qui suit le curseur, d'après « Hover Image List » (21st.dev/@educalvolpz), à la charte.
import { motion, useMotionValue, useSpring, useTransform, useVelocity } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type PointerEvent } from "react";
import { offres } from "@/content/site";
import { useReduced } from "@/lib/useReduced";

const W = 250;
const H = 312;

export function OffersList() {
  const box = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [on, setOn] = useState(false);
  const reduced = useReduced();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { damping: 28, stiffness: 260 });
  const sy = useSpring(y, { damping: 28, stiffness: 260 });
  const sk = useTransform(useVelocity(sx), [-1400, 1400], [9, -9]);

  const move = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || reduced || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const nx = Math.min(e.clientX - r.left + 36, r.width - W);
    const ny = e.clientY - r.top - H / 2;
    if (on) { x.set(nx); y.set(ny); } else { sx.jump(nx); sy.jump(ny); x.set(nx); y.set(ny); setOn(true); }
  };

  return (
    <div ref={box} className="relative mt-10 border-b border-line" onPointerMove={move} onPointerLeave={() => setOn(false)}>
      {offres.map((o, i) => {
        const inner = (
          <>
            <span className="relative size-18 flex-none overflow-hidden rounded-sm md:hidden"><Image src={o.photo.src} alt="" fill sizes="72px" className="object-cover" /></span>
            <span className="e flex-[0_0_28px] text-bleu! max-md:hidden">{o.key}</span>
            <span className="d flex-[1_1_200px] text-[clamp(44px,5.2vw,76px)] sm:whitespace-nowrap">{o.title}</span>
            <span className="flex-[1_1_280px] text-base text-muted sm:max-xl:col-start-2 sm:max-xl:row-start-2">{o.text}</span>
            <span className="flex items-center justify-between gap-5 max-sm:w-full">
              <span className="d text-[34px] leading-none! whitespace-nowrap text-bleu">{o.price}</span>
              <svg className="ar flex-none" aria-hidden="true" width="44" height="24" viewBox="0 0 44 24"><path d="M0 12H40M30 3l10 9-10 9" fill="none" stroke="currentColor" strokeWidth="2.5" /></svg>
            </span>
          </>
        );
        const cls = "offer flex flex-wrap items-center gap-x-8 gap-y-3 py-8.5 max-md:gap-x-5 sm:grid sm:grid-cols-[72px_1fr_264px] md:grid-cols-[28px_1fr_264px] xl:grid-cols-[28px_1.5fr_1fr_264px]";
        const enter = () => setActive(i);
        return o.href.startsWith("#")
          ? <a key={o.key} href={o.href} className={cls} onPointerEnter={enter}>{inner}</a>
          : <Link key={o.key} href={o.href} className={cls} onPointerEnter={enter}>{inner}</Link>;
      })}
      <motion.div aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-10 overflow-hidden rounded-md max-md:hidden"
        style={{ width: W, height: H, x: sx, y: sy, skewX: sk }} initial={false}
        animate={{ clipPath: on && !reduced ? "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" : "polygon(50% 0%, 60% 0%, 50% 100%, 40% 100%)", opacity: on && !reduced ? 1 : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
        {offres.map((o, i) => (
          <div key={o.key} className="stack-photo absolute inset-0" data-active={i === active}>
            <Image src={o.photo.src} alt="" fill loading="eager" sizes="250px" className="object-cover" />
          </div>
        ))}
      </motion.div>
    </div>
  );
}
