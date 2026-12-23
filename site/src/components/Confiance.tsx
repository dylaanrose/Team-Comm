import Image from "next/image";
import { SkewLink } from "./SkewButton";

// Clubs clients. Logo détouré, carré, 400 px, dans public/media/clubs.
const clubs = [{ nom: "AS Bischoffsheim", detail: "Football · Bas-Rhin", logo: "/media/clubs/as-bischoffsheim.webp" }];

/** Bandeau « Ils nous font confiance », juste avant les chiffres de l'ASB. */
export function Confiance() {
  return (
    <section aria-labelledby="confiance" className="border-t border-line bg-noir px-(--page) py-14">
      <div className="wrap flex flex-col items-center gap-8 text-center md:flex-row md:justify-center md:gap-20 md:text-left">
        <h2 id="confiance" className="d text-[clamp(34px,4vw,48px)]">Ils nous font<br className="max-md:hidden" /> confiance</h2>
        <ul className="flex flex-wrap justify-center gap-x-14 gap-y-8">
          {clubs.map((c) => (
            <li key={c.nom} className="flex items-center gap-5 text-left">
              <Image src={c.logo} alt={`Logo de l’${c.nom}`} width={112} height={112} className="size-24 md:size-28" />
              <div>
                <p className="d text-[34px] leading-none!">{c.nom}</p>
                <p className="mt-2 text-sm text-muted">{c.detail}</p>
              </div>
            </li>
          ))}
        </ul>
        <SkewLink href="#resultats" arrow small variant="line">Voir leurs résultats</SkewLink>
      </div>
    </section>
  );
}
