import { useSyncExternalStore } from "react";

const q = () => matchMedia("(prefers-reduced-motion: reduce)");
const subscribe = (cb: () => void) => { const m = q(); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };

/** Faux au rendu serveur puis corrigé après hydratation : useReducedMotion de motion laisse en place les styles du serveur. */
export const useReduced = () => useSyncExternalStore(subscribe, () => q().matches, () => false);
