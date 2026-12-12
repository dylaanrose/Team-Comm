"use client";
import { motion } from "motion/react";
import { useId, type ReactNode } from "react";

/** Groupe de boutons exclusifs, le fond blanc glisse vers l'option choisie. */
export function Segmented<T extends string>({ label, options, value, onChange, className = "" }: {
  label: string;
  options: readonly (readonly [T, ReactNode])[];
  value: T;
  onChange: (v: T) => void;
  className?: string;
}) {
  const id = useId();
  return (
    <div role="group" aria-label={label} className={`inline-grid max-w-full grid-flow-col auto-cols-fr border border-blanc ${className}`}>
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={value === v} onClick={() => onChange(v)}
          className={`relative isolate min-h-12 cursor-pointer px-5.5 py-2 text-[15px] leading-tight font-bold max-sm:px-2.5 transition-colors duration-300 ${value === v ? "text-noir" : "text-blanc"}`}>
          {value === v && <motion.span layoutId={id} className="absolute inset-0 -z-10 bg-blanc" transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }} />}
          {text}
        </button>
      ))}
    </div>
  );
}
