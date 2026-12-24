import type { Metadata } from "next";
import Link from "next/link";
import { Identite, Legal, type Article } from "@/components/Legal";
import { directeurPublication, entreprises, hebergeur, miseAJour } from "@/content/legal";

const { eclipsia, agoria } = entreprises;

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeurs du site La Team Comm, directeur de la publication, hébergeur, propriété intellectuelle et données personnelles.",
};

const articles: Article[] = [
  {
    title: "Éditeurs du site",
    body: (
      <>
        <p>Ce site est édité conjointement par deux entreprises individuelles indépendantes, réunies sous la marque commune La Team Comm. La Team Comm n’est pas une société et n’a pas de personnalité juridique propre.</p>
        <Identite e={eclipsia} />
        <Identite e={agoria} />
        <p>Eclipsia vend et facture les prestations de communication, Agoria les sites web. Le détail figure dans les <Link href="/cgv">conditions générales de vente</Link>.</p>
      </>
    ),
  },
  {
    title: "Directeur de la publication",
    body: <p>{directeurPublication}.</p>,
  },
  {
    title: "Hébergeur",
    body: (
      <p>
        <strong>{hebergeur.nom}</strong><br />
        {hebergeur.adresse}<br />
        {hebergeur.immatriculation}<br />
        Téléphone&nbsp;: {hebergeur.tel} · {hebergeur.site}
      </p>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <>
        <p>Les textes, visuels, photos, vidéos, logos et la mise en page de ce site appartiennent à leurs éditeurs ou sont utilisés avec l’accord de leurs titulaires. Les réalisations présentées pour des clubs sont montrées avec leur accord&nbsp;; les noms et logos des clubs restent leur propriété.</p>
        <p>Toute reproduction, représentation ou adaptation, totale ou partielle, sans autorisation écrite préalable est interdite (articles L. 335-2 et suivants du Code de la propriété intellectuelle).</p>
      </>
    ),
  },
  {
    title: "Données personnelles",
    body: (
      <>
        <p><strong>Responsables du traitement.</strong> {eclipsia.personne} ({eclipsia.nom}) et {agoria.personne} ({agoria.nom}), responsables conjoints, aux coordonnées indiquées plus haut.</p>
        <p><strong>Données collectées.</strong> Uniquement celles que vous saisissez dans nos formulaires&nbsp;:</p>
        <ul>
          <li>demande d’un club&nbsp;: nom, club, e-mail, sport, formule envisagée, durée d’engagement et message&nbsp;;</li>
          <li>candidature d’un créateur&nbsp;: nom, e-mail, ville ou secteur, liens vers vos réalisations, clubs suivis, compétences, matériel, logiciels, disponibilités, statut et motivation. La candidature est réservée aux personnes majeures.</li>
        </ul>
        <p><strong>À quoi elles servent.</strong> À répondre à votre demande et à préparer un devis, ou à étudier votre candidature. Ces traitements reposent sur les démarches que vous engagez avant un éventuel contrat (article 6.1.b du RGPD).</p>
        <p><strong>Qui y a accès.</strong> Les deux entreprises éditrices, et leurs prestataires techniques&nbsp;: l’hébergeur du site et le service d’envoi d’e-mails Resend (Resend, Inc., États-Unis), dans le cadre des garanties prévues par le RGPD pour les transferts hors de l’Union européenne. Vos données ne sont ni vendues ni cédées.</p>
        <p><strong>Combien de temps.</strong> Trois ans après notre dernier échange pour les demandes de clubs, deux ans pour les candidatures non retenues. Les données des clients sont conservées le temps du contrat, puis le temps imposé par les obligations comptables.</p>
        <p><strong>Vos droits.</strong> Vous pouvez demander l’accès à vos données, leur rectification, leur effacement, la limitation du traitement ou leur portabilité, et vous opposer au traitement, en écrivant à <a href={`mailto:${eclipsia.email}`}>{eclipsia.email}</a> ou à <a href={`mailto:${agoria.email}`}>{agoria.email}</a>. Vous pouvez aussi adresser une réclamation à la CNIL (<a href="https://www.cnil.fr" rel="noopener">www.cnil.fr</a>).</p>
      </>
    ),
  },
  {
    title: "Cookies",
    body: <p>Ce site n’utilise aucun cookie publicitaire ni de mesure d’audience, et ne dépose aucun traceur soumis à votre consentement.</p>,
  },
  {
    title: "Responsabilité",
    body: (
      <>
        <p>Les informations et les tarifs présentés sur ce site sont donnés à titre indicatif et peuvent évoluer&nbsp;: seul un devis accepté engage l’entreprise qui l’a établi. Les chiffres de la rubrique Résultats sont ceux d’un club que nous suivons et ne constituent pas une promesse de résultat.</p>
        <p>Ce site peut renvoyer vers d’autres sites, dont nous ne maîtrisons pas le contenu.</p>
      </>
    ),
  },
  {
    title: "Droit applicable",
    body: <p>Ce site et ces mentions légales sont soumis au droit français.</p>,
  },
];

export default function MentionsLegales() {
  return (
    <Legal title="Mentions légales" updated={miseAJour} articles={articles}
      intro={<p>Qui édite ce site, qui l’héberge et ce que nous faisons des informations que vous nous confiez.</p>} />
  );
}
