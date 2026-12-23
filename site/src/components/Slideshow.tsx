"use client";
import { useState, type CSSProperties, type ReactNode } from "react";

type Ctx = { active: boolean; hold: (on: boolean) => void };
export type Slide = { label: string; node: ReactNode | ((c: Ctx) => ReactNode); time?: number };

/** Diaporama : la barre du repère actif sert de minuterie, sa fin d'animation passe à la suite. */
export function Slideshow({ slides, frame, label }: { slides: Slide[]; frame: (stage: ReactNode) => ReactNode; label: string }) {
  const [active, setActive] = useState(0);
  const [stopped, setStopped] = useState(false);
  const [hover, setHover] = useState(false);
  const [held, setHeld] = useState(false); // une vidéo avec le son retient le diaporama
  const stage = (
    <div className="slides">
      {slides.map((s, i) => (
        <div key={s.label} className="slide" data-active={i === active} inert={i !== active}>{typeof s.node === "function" ? s.node({ active: i === active, hold: setHeld }) : s.node}</div>
      ))}
    </div>
  );
  return (
    <div role="group" aria-roledescription="diaporama" aria-label={label} data-paused={stopped || hover || held}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)} onPointerLeave={() => setHover(false)}>
      {frame(stage)}
      <div className="mt-2 flex items-center justify-center gap-1">
        {slides.map((s, i) => (
          <button key={s.label} type="button" aria-label={s.label} aria-current={i === active}
            onClick={() => setActive(i)} style={s.time ? ({ "--slide-time": `${s.time}s` } as CSSProperties) : undefined} className="flex size-11 cursor-pointer items-center justify-center">
            <span className="tick"><i onAnimationEnd={() => setActive((active + 1) % slides.length)} /></span>
          </button>
        ))}
        <button type="button" onClick={() => setStopped(!stopped)} aria-label={stopped ? "Relancer le défilement" : "Mettre le défilement en pause"}
          className="flex size-11 cursor-pointer items-center justify-center text-muted hover:text-blanc motion-reduce:hidden">
          <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
            {stopped ? <path d="M1 0l11 7-11 7z" /> : <path d="M0 0h4v14H0zM8 0h4v14H8z" />}
          </svg>
        </button>
      </div>
    </div>
  );
}
