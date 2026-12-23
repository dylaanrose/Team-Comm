import { Cinema } from "@/components/Cinema";
import { Contact } from "@/components/Contact";
import { Equipe } from "@/components/Equipe";
import { Faq } from "@/components/Faq";
import { GrandChelem } from "@/components/GrandChelem";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { OffersList } from "@/components/OffersList";
import { Resultats } from "@/components/Resultats";
import { Resumes } from "@/components/Resumes";
import { RowList } from "@/components/RowList";
import { Section } from "@/components/Section";
import { Showcase } from "@/components/Showcase";
import { Steps } from "@/components/Steps";
import { Viewfinder } from "@/components/Viewfinder";
import { constat, etapesAccueil, faqAccueil, photos } from "@/content/site";

export default function Accueil() {
  return (
    <>
      <Hero eyebrow="L’agence créative au service du sport" lines={["Votre club vit", "chaque week-end.", "Montrez-le."]}
        lead={"Communication sur les réseaux, site web, ou les deux : La Team Comm donne à votre club amateur l’image qu’il mérite."}
        cta={{ label: "Découvrir les offres", href: "#offres" }} aside={<Viewfinder />} photo={photos.terrain.src} />
      <Marquee />
      <Cinema />
      <Section light id="constat" n="01" label="Constat" title={"Pas de community manager ? C’est normal."}><RowList rows={constat} /></Section>
      <Section id="resultats" n="02" label="Résultats" title="La preuve par le terrain"><Resultats /></Section>
      <Section light id="offres" n="03" label="Offres" title="Trois façons de nous confier votre image"><OffersList /></Section>
      <GrandChelem />
      <Section light id="methode" n="04" label="Méthode" title="Un démarrage en quatre étapes"><Steps items={etapesAccueil} /></Section>
      <Section id="realisations" n="05" label="Réalisations" title="Ce que ça donne sur le terrain"><Showcase /></Section>
      <Section light id="videos" n="06" label="Vidéos" title="Nos résumés de match"><Resumes /></Section>
      <Section id="equipe" n="07" label="Équipe" title="Ceux qui font vos contenus"><Equipe /></Section>
      <Section light id="faq" n="08" label="Questions" title="Ce que les clubs nous demandent"><Faq items={faqAccueil} /></Section>
      <Contact n="09" />
    </>
  );
}
