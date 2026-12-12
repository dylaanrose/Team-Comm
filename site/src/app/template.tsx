"use client";
import { useEffect, useState, type ReactNode } from "react";

let visited = false; // le volet ne joue qu'entre deux pages, jamais au premier chargement

export default function Template({ children }: { children: ReactNode }) {
  const [sweep] = useState(visited);
  useEffect(() => { visited = true; }, []);
  return (
    <>
      <div className={sweep ? "page-in" : undefined}>{children}</div>
      {sweep && <div className="blade" aria-hidden="true" />}
    </>
  );
}
