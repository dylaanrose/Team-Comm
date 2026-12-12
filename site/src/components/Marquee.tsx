"use client";
// D'après « Scroll Velocity Text » (21st.dev/@cnippet-dev), réduit à une ligne et à la charte.
import { motion, useAnimationFrame, useInView, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from "motion/react";
import { useReduced } from "@/lib/useReduced";
import { useRef } from "react";

const words = ["Affiches", "Résultats", "Photos", "Reels", "Sites web", "Sponsors", "Image de marque"];

const Line = () => (
  <span className="flex shrink-0">
    {words.map((w, i) => (
      <span key={w} className="pr-4">{w} <span className={`pl-2 ${i % 2 ? "text-bleu" : "text-violet"}`}>{"//"}</span></span>
    ))}
  </span>
);

export function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const reduced = useReduced();
  const { scrollY } = useScroll();
  const speed = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const pos = useMotionValue(0); // pourcentage d'une moitié
  const x = useTransform(pos, (v) => `${-((v % 25) + 25) % 25}%`);
  const skewX = useTransform(speed, [-2500, 2500], [10, -10], { clamp: true });
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    if (!inView || reduced) return;
    const v = Math.max(-5, Math.min(5, speed.get() / 250));
    if (Math.abs(v) > 0.15) dir.current = Math.sign(v);
    pos.set(pos.get() + dir.current * (1 + Math.abs(v)) * 0.75 * (Math.min(delta, 50) / 1000));
  });

  return (
    <div ref={ref} aria-hidden="true" className="overflow-hidden border-y border-line py-4">
      <motion.div className="d flex w-max text-4xl leading-none! whitespace-nowrap" style={{ x, skewX }}>
        <Line /><Line /><Line /><Line />
      </motion.div>
    </div>
  );
}
