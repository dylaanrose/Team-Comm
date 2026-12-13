import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { Financing } from "@/components/Financing";
import { GrandChelem } from "@/components/GrandChelem";
import { Hero } from "@/components/Hero";
import { PackBuilder } from "@/components/PackBuilder";
import { PackToggle } from "@/components/PackToggle";
import { RowList } from "@/components/RowList";
import { Section } from "@/components/Section";
import { Viewfinder } from "@/components/Viewfinder";
import { metiers, photos } from "@/content/site";
import { euro } from "@/lib/price";

export const metadata: Metadata = {
  title: "Communication pour clubs de sport",
  description: "Affiches de match, résultats, photos et vidéos publiés chaque semaine pour votre club. Kit autonome à 390 €, packs dès 290 € par mois, jusqu’à −15 % sur la saison.",
};

const tarifs = [["Kit Club", 390, ""], ["Essentiel", 290, " / mois"], ["Terrain", 490, " / mois"], ["Signature", 690, " / mois"]] as const;

export default function Communication() {
  return (
    <>
      <Hero eyebrow="Service 01 · Communication" lines={["Vos réseaux,", "à l’heure,", "chaque semaine."]}
        lead={"Affiches, résultats, photos, vidéos : nous publions pour votre club, ou nous vous donnons les modèles pour le faire vous-mêmes."}
        cta={{ label: "Voir les packs", href: "#packs" }} aside={<Viewfinder />} photo={photos.film.src}>
        <div className="in wrap mt-8 grid grid-cols-2 gap-x-8 md:grid-cols-4" style={{ "--i": 6 } as React.CSSProperties}>
          {tarifs.map(([n, p, u]) => (
            <a key={n} href="#packs" className="border-t border-blanc py-4 transition-colors hover:border-bleu hover:text-bleu">
              <span className="e block">{n}</span><span className="d text-[clamp(30px,3vw,40px)] leading-[1.1]!">{euro(p)}{u}</span>
            </a>
          ))}
        </div>
      </Hero>
      <Section light id="metiers" n="01" label="Métiers" title="Quatre métiers, une équipe"><RowList rows={metiers} /></Section>
      <Section id="packs" n="02" label="Packs" title="Quatre packs, deux façons de travailler"><PackToggle /></Section>
      <Section light id="sur-mesure" n="03" label="Sur mesure" title="Je crée mon pack"><PackBuilder /></Section>
      <Section id="financement" n="04" label="Financement" raised><Financing /></Section>
      <GrandChelem />
      <Contact n="05" />
    </>
  );
}
