"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { photos } from "@/content/site";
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
/** Nos vraies affiches pour l'AS Bischoffsheim : le cadre a leur format 4:5. */
const Poster = ({ src, alt, preload }: { src: string; alt: string; preload?: boolean }) => (
  <Image src={R + src} alt={alt} fill sizes={sizes} preload={preload} className="object-cover" />
);

const affiches = [
  { src: "jour-de-match.webp", label: "Voir l’affiche Jour de match", alt: "Affiche « Jour de match » : Molsheim Erno ES 2 contre l’AS Bischoffsheim, Régional 3, avec les logos des partenaires" },
  { src: "resultats-week-end.webp", label: "Voir l’affiche des résultats", alt: "Affiche « Résultats du week-end » de l’AS Bischoffsheim : les scores des quatre équipes du club" },
  { src: "affiche-match.webp", label: "Voir l’affiche de match photo", alt: "Affiche de match photo : un joueur de l’AS Bischoffsheim frappe le ballon, rendez-vous dimanche 23 novembre à Geispolsheim" },
];

/**
 * Vidéo verticale montrée en entier (l'image d'attente floutée remplit les bords).
 * Muette en boucle quand sa vue est active ; avec le son, elle retient le diaporama jusqu'à la fin.
 * ponytail: continue de jouer hors écran, ajouter un IntersectionObserver si la batterie compte.
 */
function HeroVideo({ src, poster, label, active, hold }: { src: string; poster: string; label: string; active: boolean; hold: (on: boolean) => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [sound, setSound] = useState(false);
  const on = sound && active;
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (!active) return v.pause();
    if (!v.src) v.src = src;
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(() => {});
  }, [active, src]);
  useEffect(() => { ref.current!.muted = !on; hold(on); }, [on, hold]); // React ne suit pas toujours la propriété muted
  const toggle = () => {
    const v = ref.current!;
    if (!sound) { if (!v.src) v.src = src; v.currentTime = 0; v.muted = false; v.play().catch(() => {}); }
    setSound(!sound);
  };
  return (
    <>
      <Image src={poster} alt="" fill sizes={sizes} className="scale-110! object-cover opacity-60 blur-2xl" />
      <video ref={ref} poster={poster} muted={!on} loop={!on} playsInline preload="none" aria-label={label}
        onEnded={() => setSound(false)} className="absolute inset-0 size-full object-contain" />
      <button type="button" onClick={toggle} aria-pressed={on}
        className="absolute bottom-3 left-3 z-2 flex h-11 cursor-pointer items-center gap-2 rounded-full bg-noir/75 px-4 text-sm font-semibold text-blanc backdrop-blur-sm hover:bg-noir">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor" />
          {on ? <path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /> : <path d="m22 9-6 6M16 9l6 6" />}
        </svg>
        {on ? "Couper le son" : "Activer le son"}
      </button>
    </>
  );
}

const videos = [
  { src: "resume-match-1.mp4", poster: "resume-match-1-poster.jpg", label: "Résumé de match présenté par Morgane et Elena" },
  { src: "video-fun.mp4", poster: "video-fun-poster.jpg", label: "Vidéo : le poste le plus simple selon nos joueurs" },
];
const video = (v: (typeof videos)[number]) => ({
  label: `Voir la vidéo : ${v.label}`, time: 15,
  node: (c: { active: boolean; hold: (on: boolean) => void }) => <HeroVideo src={R + v.src} poster={R + v.poster} label={v.label} {...c} />,
});

export function Viewfinder() {
  return (
    <Slideshow
      label="Nos réalisations pour l’AS Bischoffsheim"
      slides={[
        { label: affiches[0].label, node: <Poster {...affiches[0]} preload /> },
        video(videos[0]),
        { label: affiches[1].label, node: <Poster {...affiches[1]} /> },
        video(videos[1]),
        { label: affiches[2].label, node: <Poster {...affiches[2]} /> },
      ]}
      frame={(stage) => (
        <div className="corners-in relative p-4">
          <Corners />
          <div className="relative aspect-4/5 overflow-hidden rounded-md bg-surface">
            {stage}
            <span className="rec absolute top-4 right-4.5 z-2">REC</span>
          </div>
        </div>
      )}
    />
  );
}
