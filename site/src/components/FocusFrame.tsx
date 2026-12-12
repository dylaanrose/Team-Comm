"use client";
import { useEffect, useRef } from "react";

const PAD = 10;
const SIZE = 22;

/** Cadre viseur unique qui fait la mise au point sur l'élément [data-focus] survolé. */
export function FocusFrame() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const corners = [...el.children] as HTMLElement[];
    let target: Element | null = null;
    let raf = 0;
    let box: number[] | null = null; // gauche, haut, droite, bas

    const frame = () => {
      raf = 0;
      if (!target?.isConnected) return leave();
      const r = target.getBoundingClientRect();
      const goal = [r.left - PAD, r.top - PAD, r.right + PAD, r.bottom + PAD];
      // Première apparition : le cadre part plus large puis se resserre, comme un autofocus.
      box ??= [goal[0] - 40, goal[1] - 40, goal[2] + 40, goal[3] + 40];
      box = box.map((v, i) => v + (goal[i] - v) * (instant ? 1 : 0.2));
      const [l, t, rr, b] = box;
      const pts = [[l, t], [rr - SIZE, t], [l, b - SIZE], [rr - SIZE, b - SIZE]];
      corners.forEach((c, i) => (c.style.transform = `translate3d(${pts[i][0]}px, ${pts[i][1]}px, 0)`));
      raf = requestAnimationFrame(frame);
    };
    const leave = () => {
      target = null;
      el.dataset.on = "false";
      cancelAnimationFrame(raf);
      raf = 0;
      box = null;
    };
    const over = (e: PointerEvent) => {
      const next = (e.target as Element).closest?.("[data-focus]") ?? null;
      if (next === target) return;
      if (!next) return leave();
      target = next;
      el.dataset.on = "true";
      if (!raf) raf = requestAnimationFrame(frame);
    };
    document.addEventListener("pointerover", over, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(raf);
    };
  }, []);
  return <div ref={ref} className="focus-frame" aria-hidden="true"><span /><span /><span /><span /></div>;
}
