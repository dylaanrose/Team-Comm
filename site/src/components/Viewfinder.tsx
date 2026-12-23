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

const R = "/media/realisations/";
/** Nos vraies affiches pour l'AS Bischoffsheim, montrées en entier ; la même image floutée remplit les bords. */
const Poster = ({ src, alt, preload }: { src: string; alt: string; preload?: boolean }) => (
  <>
    <Image src={R + src} alt="" fill sizes={sizes} className="scale-110! object-cover opacity-60 blur-2xl" />
    <Image src={R + src} alt={alt} fill sizes={sizes} preload={preload} className="object-contain" />
  </>
);

const affiches = [
  { src: "jour-de-match.webp", label: "Voir l’affiche Jour de match", alt: "Affiche « Jour de match » : Molsheim Erno ES 2 contre l’AS Bischoffsheim, Régional 3, avec les logos des partenaires" },
  { src: "resultats-week-end.webp", label: "Voir l’affiche des résultats", alt: "Affiche « Résultats du week-end » de l’AS Bischoffsheim : les scores des quatre équipes du club" },
  { src: "le-groupe.webp", label: "Voir l’affiche du groupe", alt: "Affiche « Le groupe » : la liste des joueurs convoqués, poste par poste, avant le match contre Eckwersheim" },
  { src: "affiche-match.webp", label: "Voir l’affiche de match photo", alt: "Affiche de match photo : un joueur de l’AS Bischoffsheim frappe le ballon, rendez-vous dimanche 23 novembre à Geispolsheim" },
];

export function Viewfinder() {
  return (
    <Slideshow
      label="Nos réalisations pour l’AS Bischoffsheim"
      slides={[
        ...affiches.slice(0, 1).map((f) => ({ label: f.label, node: <Poster {...f} preload /> })),
        { label: "Voir la vidéo des joueurs", time: 15, node: <LazyVideo src={R + "video-fun.mp4"} poster={R + "video-fun-poster.jpg"} className="absolute inset-0 size-full object-cover" /> },
        ...affiches.slice(1).map((f) => ({ label: f.label, node: <Poster {...f} /> })),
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
