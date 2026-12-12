import Image from "next/image";
import { photos } from "@/content/site";

export function Financing() {
  return (
    <>
      <div className="flex flex-wrap items-end gap-x-16 gap-y-6">
        <div className="d slide-x flex-[1_1_360px] text-[clamp(64px,10vw,150px)] leading-[.82]! whitespace-nowrap">3 × 1&nbsp;000&nbsp;€</div>
        <div className="min-w-0 flex-[1_1_min(340px,100%)]">
          <h2 className="d text-[clamp(32px,3.6vw,52px)]">Vos partenaires financent votre communication</h2>
          <p className="mt-4 text-muted">Trois partenaires locaux à 1&nbsp;000&nbsp;€ l’année couvrent le Pack Essentiel engagé sur la saison, soit 2&nbsp;460&nbsp;€ pour dix mois. En échange, leur logo accompagne le résultat de chaque week-end.</p>
        </div>
      </div>
      <div className="shutter relative mt-14 aspect-21/9 overflow-hidden rounded-md max-sm:aspect-4/3">
        <Image src={photos.panneaux.src} alt={photos.panneaux.alt} fill sizes="(min-width: 1280px) 1060px, 92vw" className="photo-drift scale-112 object-cover" />
      </div>
    </>
  );
}
