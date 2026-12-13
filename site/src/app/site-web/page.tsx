import type { Metadata } from "next";
import { BrowserMock } from "@/components/BrowserMock";
import { Contact } from "@/components/Contact";
import { Faq } from "@/components/Faq";
import { GrandChelem } from "@/components/GrandChelem";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { PackGrid } from "@/components/PackGrid";
import { RowList } from "@/components/RowList";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { contenuSite, etapesSite, faqSite, packsSite, photos } from "@/content/site";

export const metadata: Metadata = {
  title: "Site web pour clubs de sport",
  description: "Équipes, calendrier, résultats, partenaires et inscriptions : un site de club à vos couleurs, dès 490 €, que vos bénévoles mettent à jour.",
};

export default function SiteWeb() {
  return (
    <>
      <Hero big wideAside eyebrow="Service 02 · Site web" lines={["Un site", "à la hauteur", "du club."]}
        lead={"Équipes, calendrier, partenaires, inscriptions : un site à vos couleurs, que vos bénévoles mettent à jour sans nous appeler."}
        cta={{ label: "Voir les packs", href: "#packs" }} aside={<BrowserMock />} photo={photos.terrain.src} />
      <Marquee />
      <Section light id="contenu" n="01" label="Contenu" title="Tout ce qu’on cherche sur le site d’un club"><RowList rows={contenuSite} /></Section>
      <Section id="packs" n="02" label="Packs" title="Deux sites, un suivi"><PackGrid packs={packsSite} note={"Paiement en ligne des licences, boutique, billetterie : sur devis."} /></Section>
      <Section light id="methode" n="03" label="Méthode" title="En ligne en quatre étapes"><Steps items={etapesSite} /></Section>
      <GrandChelem />
      <Section light id="faq" n="04" label="Questions" title="Ce que les clubs nous demandent"><Faq items={faqSite} /></Section>
      <Contact n="05" />
    </>
  );
}
