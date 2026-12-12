"use client";
import Image from "next/image";
import { photos } from "@/content/site";
import { LazyVideo } from "./LazyVideo";
import { Slideshow } from "./Slideshow";

export const Corners = () => <><i className="corner" /><i className="corner" /><i className="corner" /><i className="corner" /></>;

const sizes = "(min-width: 860px) 400px, 90vw";
const shade = "absolute inset-0 bg-linear-to-t from-noir from-5% via-noir/45 via-45% to-noir/25";

export function Affiche({ preload }: { preload?: boolean }) {
  return (
    <div className="relative flex h-full flex-col justify-between p-6.5">
      <Image src={photos.joueur.src} alt={photos.joueur.alt} fill sizes={sizes} preload={preload} className="object-cover object-top" />
      <div className={shade} />
      <div className="e relative text-bleu!">Jour de match</div>
      <div className="relative">
        <div className="d leading-[.95]!">
          <div className="text-[clamp(40px,4.4vw,56px)]">Votre club</div>
          <div className="text-[28px]">contre</div>
          <div className="text-[clamp(40px,4.4vw,56px)] text-bleu">L’adversaire</div>
        </div>
        <div className="mt-4 mb-3 h-1 w-28 bg-(image:--degrade)" />
        <div className="text-[15px] font-semibold tracking-[.08em]">SAMEDI · 18 H · À DOMICILE</div>
        <div className="mt-1 text-sm text-blanc/80">Le logo de votre partenaire ici</div>
      </div>
    </div>
  );
}

const Resultat = () => (
  <div className="relative flex h-full flex-col justify-between p-6.5">
    <Image src={photos.victoire.src} alt={photos.victoire.alt} fill sizes={sizes} className="object-cover object-top" />
    <div className={shade} />
    <div className="e relative text-bleu!">Résultat</div>
    <div className="relative">
      <div className="d text-[clamp(110px,12vw,160px)] leading-[.85]!">3 <span className="text-bleu">–</span> 1</div>
      <div className="d mt-3 text-[38px] leading-none!">Victoire à domicile</div>
      <div className="mt-2 text-sm text-blanc/80">Présenté par votre partenaire</div>
    </div>
  </div>
);

const Interview = () => (
  <div className="relative flex h-full flex-col justify-between p-6.5">
    <LazyVideo src="/media/coach.mp4" poster="/media/coach-poster.jpg" className="absolute inset-0 size-full object-cover" />
    <div className="absolute inset-0 bg-linear-to-t from-noir from-5% to-transparent to-50%" />
    <div className="e relative text-blanc!">Interview d’après-match</div>
    <div className="relative">
      <div className="d text-[38px] leading-none!">Le coach au micro</div>
      <div className="mt-2 text-sm text-blanc/80">Format vertical, sous-titré</div>
    </div>
  </div>
);

export function Viewfinder() {
  return (
    <Slideshow
      label="Exemples de visuels"
      slides={[
        { label: "Voir l’affiche de match", node: <Affiche preload /> },
        { label: "Voir le visuel de résultat", node: <Resultat /> },
        { label: "Voir la vidéo interview", node: <Interview /> },
      ]}
      frame={(stage) => (
        <div className="corners-in relative p-6">
          <Corners />
          <div className="relative h-[min(500px,118vw)] overflow-hidden rounded-md bg-surface">
            {stage}
            <span className="rec absolute top-4 right-4.5 z-2">REC</span>
          </div>
        </div>
      )}
    />
  );
}
