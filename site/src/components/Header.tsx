"use client";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/content/site";
import { Logo } from "./Logo";
import { SkewLink } from "./SkewButton";

function Timecode() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t0 = performance.now();
    const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
    const id = setInterval(() => {
      const s = (performance.now() - t0) / 1000;
      if (ref.current) ref.current.textContent = `${pad(s / 3600)}:${pad((s / 60) % 60)}:${pad(s % 60)}:${pad((s % 1) * 25)}`;
    }, 80);
    return () => clearInterval(id);
  }, []);
  return <span aria-hidden="true" className="hidden min-[73.75rem]:block"><span className="rec text-muted tabular-nums"><span ref={ref}>00:00:00:00</span></span></span>;
}

/** Sur les pages sans ces sections, les ancres des pages clubs (#contact, #grand-chelem) renvoient vers l'accueil. */
const sansAncres = ["/rejoindre", "/mentions-legales", "/cgv"];
export const anchor = (path: string, href: string) => (href.startsWith("#") && sansAncres.includes(path) ? `/${href}` : href);

export function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const { scrollY, scrollYProgress } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  useMotionValueEvent(scrollY, "change", (y) => {
    const d = y - (scrollY.getPrevious() ?? 0);
    if (Math.abs(d) > 4) setHidden(d > 0 && y > 320);
  });
  useEffect(() => menu.current?.close(), [path]);
  const lit = hover ?? nav.find((n) => n.href === path)?.href;
  const close = () => menu.current?.close();
  const team = path === "/rejoindre";

  return (
    <header onFocus={() => setHidden(false)}
      className={`sticky top-0 z-(--z-header) border-b border-line bg-noir/90 backdrop-blur-md transition-transform duration-500 ease-out ${hidden ? "-translate-y-full" : ""}`}>
      <div className="px-(--page) py-3.5"><div className="wrap flex items-center justify-between gap-6 max-sm:gap-3">
        <Link href="/" className="flex min-h-11 items-center gap-3" aria-label="La Team Comm, accueil">
          <Logo height={46} className="flex-none" />
          <span className="d text-[26px] leading-none! tracking-[.04em] max-[420px]:hidden">La Team Comm</span>
        </Link>
        <Timecode />
        <nav aria-label="Navigation principale" className="hidden gap-8 text-[15px] font-semibold md:flex" onPointerLeave={() => setHover(null)}>
          {nav.map((n) => {
            const href = anchor(path, n.href);
            const props = {
              className: "relative py-2.5", onPointerEnter: () => setHover(n.href), "aria-current": n.href === path ? ("page" as const) : undefined,
              children: <>{n.label}{lit === n.href && <motion.span layoutId="nav" className="absolute inset-x-0 bottom-1 h-0.5 bg-(image:--degrade)" transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} />}</>,
            };
            return href.startsWith("#") ? <a key={n.href} href={href} {...props} /> : <Link key={n.href} href={href} {...props} />;
          })}
        </nav>
        <div className="flex items-center gap-2">
          <SkewLink href={team ? "#candidature" : anchor(path, "#contact")} small>{team ? "Postuler" : "Parler de mon club"}</SkewLink>
          <button type="button" className="flex size-11 cursor-pointer flex-col items-center justify-center gap-1.5 md:hidden" aria-label="Ouvrir le menu" onClick={() => menu.current?.showModal()}>
            <i className="h-0.5 w-6 -skew-x-[20deg] bg-blanc" /><i className="h-0.5 w-6 -skew-x-[20deg] bg-blanc" />
          </button>
        </div>
      </div></div>
      <motion.div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-(image:--degrade)" style={{ scaleX: scrollYProgress }} />
      <dialog ref={menu} className="menu flex-col justify-between px-(--page) py-3.5" aria-label="Menu">
        <div className="flex min-h-11 items-center justify-between"><span className="rec">REC</span>
          <button type="button" className="flex size-11 cursor-pointer items-center justify-center text-4xl leading-none" aria-label="Fermer le menu" onClick={close}>×</button></div>
        <nav aria-label="Navigation mobile" className="d flex flex-col text-[clamp(52px,16vw,84px)]">
          <Link href="/" onClick={close} className="border-t border-line py-3.5">Accueil</Link>
          {nav.map((n) => { const href = anchor(path, n.href); return href.startsWith("#")
            ? <a key={n.href} href={href} onClick={close} className="border-t border-line py-3.5">{n.label}</a>
            : <Link key={n.href} href={href} onClick={close} className="border-t border-line py-3.5">{n.label}</Link>; })}
        </nav>
        <p className="e pb-4">L’agence créative au service du sport</p>
      </dialog>
    </header>
  );
}
