import Image from "next/image";
import { photos } from "@/content/site";

export function Financing() {
  return (
    <>
      <div className="mt-6 text-center">
        <div className="d slide-x text-[clamp(64px,10vw,150px)] leading-[.82]! whitespace-nowrap">3 × 1&nbsp;000&nbsp;€</div>
        <div className="mx-auto mt-8 max-w-[720px]">
          <h2 className="d text-[clamp(32px,3.6vw,52px)]">Vos partenaires financent votre communication</h2>
          <p className="mx-auto mt-4 max-w-[60ch] text-muted">Trois partenaires locaux à 1&nbsp;000&nbsp;€ l’année couvrent le Pack Essentiel engagé sur la saison, soit 2&nbsp;460&nbsp;€ pour dix mois. En échange, leur logo accompagne le résultat de chaque week-end.</p>
        </div>
      </div>
      <div className="shutter relative mt-14 aspect-21/9 overflow-hidden rounded-md max-sm:aspect-4/3">
        <Image src={photos.panneaux.src} alt={photos.panneaux.alt} fill sizes="(min-width: 1280px) 1060px, 92vw" className="photo-drift scale-112 object-cover" />
      </div>
    </>
  );
}
