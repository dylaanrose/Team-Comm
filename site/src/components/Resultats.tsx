"use client";
import { resultats } from "@/content/site";
import { nombre } from "@/lib/price";
import { RollingNumber } from "./RollingNumber";
import { SkewLink } from "./SkewButton";

const [fb, ig] = resultats.plateformes;
const total = fb.vues + ig.vues;

/** Tableau d'affichage : Facebook d'un côté, Instagram de l'autre, la mesure au centre. */
const Ligne = ({ label, a, b, sub }: { label: string; a: React.ReactNode; b: React.ReactNode; sub?: [string, string] }) => (
  <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-x-4 border-t border-line py-5 sm:gap-x-10">
    <div className="text-right"><div className="d text-[clamp(30px,4.4vw,60px)]">{a}</div>{sub && <div className="text-sm text-muted">{sub[0]}</div>}</div>
    <div className="e w-[clamp(112px,14vw,160px)] text-center">{label}</div>
    <div><div className="d text-[clamp(30px,4.4vw,60px)]">{b}</div>{sub && <div className="text-sm text-muted">{sub[1]}</div>}</div>
  </div>
);

export function Resultats() {
  return (
    <>
      <p className="mx-auto mt-5 max-w-[62ch] text-center text-muted">{resultats.intro}</p>
      <div className="mt-12 text-center">
        <div className="d text-[clamp(64px,12vw,168px)] leading-[.9]! text-bleu"><RollingNumber value={total} onView format={nombre} /></div>
        <div className="mt-3 text-[clamp(17px,1.6vw,21px)] font-semibold">vues sur Facebook et Instagram</div>
      </div>

      <div className="mx-auto mt-14 max-w-[880px] border-b border-line">
        <div className="grid grid-cols-[1fr_auto_1fr] gap-x-4 pb-4 sm:gap-x-10">
          <div className="d text-right text-[clamp(24px,2.6vw,34px)] text-bleu">{fb.nom}</div>
          <div className="w-[clamp(112px,14vw,160px)]" />
          <div className="d text-[clamp(24px,2.6vw,34px)] text-bleu">{ig.nom}</div>
        </div>
        <Ligne label="Vues" a={nombre(fb.vues)} b={nombre(ig.vues)} />
        <Ligne label="Abonnés" a={nombre(fb.abonnes)} b={nombre(ig.abonnes)} />
        <Ligne label="Croissance" a={fb.croissance} b={ig.croissance} sub={[fb.periode, ig.periode]} />
      </div>

      <ul className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
        {resultats.faits.map((f) => (
          <li key={f.chiffre} className="border-t border-blanc py-5 text-center">
            <div className="d text-[clamp(40px,3.6vw,52px)]">{f.chiffre}</div>
            <p className="mt-1.5 text-[15px] text-muted">{f.texte}</p>
          </li>
        ))}
      </ul>

      <div className="mx-auto mt-14 max-w-[760px] text-center">
        <p className="d text-[clamp(30px,3.4vw,46px)]">Cette visibilité a donné des idées aux clubs voisins. <span className="text-bleu">Aujourd’hui, nous faisons la même chose pour le vôtre.</span></p>
        <div className="mt-8"><SkewLink href="#contact" arrow>Faire pareil pour mon club</SkewLink></div>
        <p className="mt-8 text-xs text-muted">{resultats.source}</p>
      </div>
    </>
  );
}
