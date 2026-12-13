"use client";
import { useEffect, useRef, useState } from "react";
import { euro } from "@/lib/price";

const digits = Array.from({ length: 10 }, (_, i) => i);

/** Chiffres façon tableau d'affichage (prix par défaut). `onView` : part de zéro à la première apparition. */
export function RollingNumber({ value, onView, format = euro }: { value: number; onView?: boolean; format?: (n: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [zero, setZero] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!onView || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setZero(!e.isIntersecting);
      if (e.isIntersecting) io.disconnect();
    });
    io.observe(el);
    return () => io.disconnect();
  }, [onView]);
  const chars = [...format(value)];
  return (
    <span ref={ref}>
      <span className="sr-only">{format(value)}</span>
      <span className="roll" aria-hidden="true">
        {chars.map((c, i) => {
          const key = chars.length - i; // clé depuis la droite : les unités gardent leur colonne
          return /\d/.test(c) ? (
            <span className="roll-col" key={key}>
              <span className="roll-strip" style={{ transform: `translateY(-${zero ? 0 : Number(c) * 10}%)`, transitionDelay: `${i * 60}ms` }}>
                {digits.map((n) => <b key={n}>{n}</b>)}
              </span>
            </span>
          ) : (
            <span key={key} className="whitespace-pre">{c}</span>
          );
        })}
      </span>
    </span>
  );
}
