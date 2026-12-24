import type { Metadata } from "next";
import { Accreditation } from "@/components/Accreditation";
import { Candidature } from "@/components/Candidature";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { CheckList } from "@/components/PackGrid";
import { RowList } from "@/components/RowList";
import { Section } from "@/components/Section";
import { Steps } from "@/components/Steps";
import { etapesTeam, faqTeam, gainsTeam, photos, profilTeam, rowsTeam } from "@/content/site";

export const metadata: Metadata = {
  title: "Rejoindre la team : créateurs de contenu sportif",
  description: "Tu crées déjà du contenu pour ton club ? Rejoins La Team Comm : des missions rémunérées auprès des clubs de la région, une formation offerte et une méthode.",
};

export default function Rejoindre() {
  return (
    <>
      <Hero big eyebrow="Créateurs · Rejoindre la team" lines={["Tu filmes", "déjà ton club ?", "Rejoins la team."]}
        lead={"Depuis plus d’un an et demi, on crée le contenu des clubs de la région. Tu fais pareil pour le tien ? Travaille avec nous, sur des missions rémunérées."}
        cta={{ label: "Postuler", href: "#candidature" }} alt={{ label: "Voir le parcours", href: "#parcours" }}
        aside={<Accreditation />} photo={photos.film.src} />
      <Section light id="deal" n="01" label="Le deal" title="Ce que la team t’apporte"><RowList rows={rowsTeam} /></Section>
      <Section id="parcours" n="02" label="Parcours" title="De la candidature à ta première mission"><Steps items={etapesTeam} /></Section>
      <Section light id="remuneration" n="03" label="Rémunération" title="Deux façons de gagner">
        <div className="mt-11 grid border-t border-t-blanc md:grid-cols-2">
          {gainsTeam.map((g) => (
            <article key={g.key} className="border-b border-line py-8 md:px-7 md:first:border-r md:first:pl-0">
              <div className="e text-bleu!">{g.key}</div>
              <h3 className="d mt-2.5 text-[clamp(36px,3.6vw,48px)]">{g.title}</h3>
              <p className="mt-3 max-w-[48ch] text-muted">{g.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-[15px] text-muted">Les pourcentages sont détaillés pendant l’entretien. Le club est facturé par Eclipsia (communication) ou Agoria (sites web), et tu factures ta part à celle des deux qui porte la mission.</p>
      </Section>
      <Section id="profils" n="04" label="Profils" title="On ne prend pas tout le monde">
        <div className="mt-11 grid gap-x-14 gap-y-10 md:grid-cols-2">
          <div><h3 className="d text-[34px]">Ce qu’on regarde</h3><CheckList items={profilTeam.regarde} className="mt-4" /></div>
          <div><h3 className="d text-[34px]">Ce qu’on attend</h3><CheckList items={profilTeam.attend} className="mt-4" /></div>
        </div>
        <p className="d mx-auto mt-12 max-w-[820px] text-center text-[clamp(30px,3.4vw,44px)]">Un créateur référent par club, <span className="text-bleu">des places limitées par secteur.</span></p>
      </Section>
      <Section light id="faq" n="05" label="Questions" title="Ce que les créateurs nous demandent"><Faq items={faqTeam} /></Section>
      <Candidature n="06" />
    </>
  );
}
