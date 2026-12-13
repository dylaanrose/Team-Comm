import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { photos } from "@/content/site";
import { Affiche } from "./Viewfinder";

const Piece = ({ title, drift, children, className = "", frame = "" }: { title: string; drift: number; children: ReactNode; className?: string; frame?: string }) => (
  <figure className={`drift ${className}`} style={{ "--drift": `${drift}px` } as CSSProperties}>
    <div className={`shutter relative aspect-4/5 overflow-hidden rounded-md bg-surface ${frame}`} data-focus>{children}</div>
    <figcaption className="d mt-4 text-[28px]">{title}</figcaption>
  </figure>
);

const Shot = ({ p, className }: { p: { src: string; alt: string }; className: string }) => (
  <div className={`relative overflow-hidden ${className}`}><Image src={p.src} alt={p.alt} fill sizes="(min-width: 860px) 340px, 90vw" className="object-cover" /></div>
);

export function Showcase() {
  return (
    <>
      <p className="mt-5 text-center text-muted">Exemples de rendu, pour un club fictif.</p>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <Piece title="Affiche de match" drift={16}><Affiche /></Piece>
        <Piece title="Reportage photo" drift={52} className="lg:mt-14">
          <div className="grid h-full grid-cols-2 grid-rows-[3fr_2fr] gap-1.5">
            <Shot p={photos.handball} className="col-span-2" />
            <Shot p={photos.tacle} className="" />
            <Shot p={photos.rugby} className="" />
          </div>
        </Piece>
        <Piece title="Site de club" drift={28} className="sm:max-lg:col-span-2 lg:mt-5" frame="sm:max-lg:aspect-3/2">
          <Image src={photos.telephone.src} alt={photos.telephone.alt} fill sizes="(min-width: 1024px) 340px, 92vw" className="object-cover object-[50%_58%]" />
        </Piece>
      </div>
    </>
  );
}
