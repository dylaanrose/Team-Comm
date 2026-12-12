"use client";
import Lenis from "lenis";
import { useEffect } from "react";
import { useReduced } from "@/lib/useReduced";

export function SmoothScroll() {
  const reduced = useReduced();
  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.12 });
    return () => lenis.destroy();
  }, [reduced]);
  return null;
}
