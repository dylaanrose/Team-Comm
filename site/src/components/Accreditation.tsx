import Image from "next/image";
import { photos } from "@/content/site";

const Line = ({ k, v }: { k: string; v: string }) => (
  <div><dt className="text-xs font-semibold tracking-[.14em] text-muted uppercase">{k}</dt><dd className="font-semibold">{v}</dd></div>
);

/** Accréditation de bord de terrain : l'aperçu de ce que reçoit un créateur de la team. */
export function Accreditation() {
  return (
    <div className="badge mx-auto max-w-[360px]">
      <div aria-hidden="true" className="mx-auto h-14 w-7 bg-linear-to-b from-violet to-bleu" />
      <div aria-hidden="true" className="mx-auto -mt-1 h-5 w-12 rounded-md border-4 border-muted" />
      <figure aria-label="Exemple d’accréditation de créateur La Team Comm" className="-mt-2 overflow-hidden rounded-xl border border-line bg-surface">
        <div className="h-2 bg-(image:--degrade)" />
        <div className="flex items-center justify-between px-6 pt-5">
          <span className="e">Accréditation</span>
          <span className="rec">REC</span>
        </div>
        <div className="d mt-3 px-6 text-[clamp(60px,6vw,84px)] text-bleu">Créateur</div>
        <div className="mx-6 mt-4 grid grid-cols-[108px_1fr] gap-5">
          <div className="relative aspect-3/4 overflow-hidden rounded-md">
            <Image src={photos.hero.src} alt="" fill sizes="108px" className="object-cover" />
          </div>
          <dl className="grid content-start gap-3 text-[15px]">
            <div><dt className="text-xs font-semibold tracking-[.14em] text-muted uppercase">Nom</dt><dd className="d text-[28px] leading-none!">Ton nom ici</dd></div>
            <Line k="Secteur" v="[Ta ville]" />
            <Line k="Saison" v={"2026‑2027"} />
          </dl>
        </div>
        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line px-6 py-4">
          <span className="flex items-center gap-2.5">
            <Image src="/brand/logo-carre.jpg" alt="" width={36} height={36} className="rounded-md" />
            <span className="d text-[22px] whitespace-nowrap">La Team Comm</span>
          </span>
          <span className="text-right text-xs font-semibold tracking-[.12em] text-muted uppercase">Accès bord terrain</span>
        </div>
      </figure>
    </div>
  );
}
