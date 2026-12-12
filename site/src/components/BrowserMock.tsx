"use client";
import Image from "next/image";
import { photos } from "@/content/site";
import { Slideshow } from "./Slideshow";

const sizes = "(min-width: 860px) 560px, 92vw";
const Photo = ({ p }: { p: { src: string; alt: string } }) => (
  <>
    <Image src={p.src} alt={p.alt} fill sizes={sizes} className="object-cover" />
    <div className="absolute inset-0 bg-linear-to-r from-noir/95 via-noir/75 to-noir/25" />
  </>
);
const box = "relative flex h-full flex-col justify-between p-6 sm:p-7";

export function BrowserMock() {
  return (
    <Slideshow
      label="Exemples d’écrans d’un site de club"
      slides={[
        {
          label: "Voir le prochain match",
          node: (
            <div className={box}>
              <Photo p={photos.tacle} />
              <div className="e relative text-bleu!">Prochain match</div>
              <div className="d relative text-[clamp(40px,4.6vw,60px)]">Votre club <span className="text-muted">vs</span> <span className="text-bleu">l’adversaire</span></div>
              <div className="relative flex items-center justify-between gap-4 border-t border-blanc/25 pt-4 text-[15px]"><span className="font-semibold tracking-[.06em]">SAMEDI · 18 H · À DOMICILE</span><span>Seniors A</span></div>
            </div>
          ),
        },
        {
          label: "Voir les résultats",
          node: (
            <div className={`${box} bg-surface`}>
              <div className="e text-bleu!">Résultats du week-end</div>
              <div className="border-b border-line">
                {[["Seniors A", "3 – 1"], ["U15", "2 – 2"], ["U13", "4 – 0"]].map(([t, s]) => (
                  <div key={t} className="flex justify-between border-t border-line py-2.5"><span>{t}</span><span className="d text-[28px] leading-none!">{s}</span></div>
                ))}
              </div>
              <div className="text-sm text-muted">Mis à jour par vos bénévoles, en deux minutes</div>
            </div>
          ),
        },
        {
          label: "Voir les inscriptions",
          node: (
            <div className={box}>
              <Photo p={photos.victoire} />
              <div className="e relative text-bleu!">Inscriptions</div>
              <div className="d relative text-[clamp(40px,4.6vw,60px)]">Rejoignez le club</div>
              <div className="relative flex items-center gap-4"><span className="inline-flex min-h-11 items-center bg-bleu px-5 text-[15px] font-bold text-noir">Je m’inscris</span><span className="text-sm">Formulaire en ligne</span></div>
            </div>
          ),
        },
      ]}
      frame={(stage) => (
        <div className="overflow-hidden rounded-lg border border-line bg-surface">
          <div aria-hidden="true" className="flex items-center gap-2 border-b border-line px-4 py-3">
            {[0, 1, 2].map((i) => <span key={i} className="size-2.5 rounded-full bg-line" />)}
            <span className="ml-3 flex h-6.5 flex-1 items-center bg-noir px-3.5 text-[13px] text-muted">www.[votre-club].fr</span>
          </div>
          <div aria-hidden="true" className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
            <span className="d text-2xl leading-none!">Votre club</span>
            <span className="flex gap-4 text-[13px] text-muted max-sm:hidden"><span>Équipes</span><span>Calendrier</span><span>Partenaires</span></span>
          </div>
          <div className="h-80">{stage}</div>
        </div>
      )}
    />
  );
}
