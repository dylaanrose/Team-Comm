import type { Metadata } from "next";
import Link from "next/link";
import { Identite, Legal, type Article } from "@/components/Legal";
import { entreprises, miseAJour } from "@/content/legal";
import { grandChelem } from "@/content/site";
import { engagements } from "@/lib/price";

const { eclipsia, agoria } = entreprises;
const remise = (id: string) => engagements.find((e) => e.id === id)!.off;

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Conditions générales de vente des prestations de communication et de sites web de La Team Comm : commande, prix, engagement, paiement, droits et responsabilités.",
};

const articles: Article[] = [
  {
    title: "Qui vous vend quoi",
    body: (
      <>
        <p>La Team Comm n’est pas une société&nbsp;: c’est une marque commune à deux entreprises indépendantes, qui travaillent ensemble pour les clubs. Selon la prestation commandée, votre contrat est conclu avec l’une ou avec l’autre. C’est elle qui établit le devis et la facture.</p>
        <p><strong>Communication</strong> (Kit Club, Pack Essentiel, Pack Terrain, Pack Signature, pack sur mesure, visuels, photos et vidéos)&nbsp;:</p>
        <Identite e={eclipsia} />
        <p><strong>Sites web</strong> (Site Express, Site Club, option Suivi)&nbsp;:</p>
        <Identite e={agoria} />
        <p><strong>Pack Grand Chelem.</strong> Il réunit un pack de communication et un site. Il donne donc lieu à deux devis et à deux factures&nbsp;: {eclipsia.nom} pour la communication, {agoria.nom} pour le site, remise comprise. Chaque entreprise répond seule de ses propres prestations&nbsp;; il n’existe aucune solidarité entre elles.</p>
        <p>Dans la suite, «&nbsp;le prestataire&nbsp;» désigne l’entreprise qui réalise la prestation concernée, et «&nbsp;le client&nbsp;» le club, l’association ou le professionnel qui la commande.</p>
      </>
    ),
  },
  {
    title: "Champ d’application",
    body: (
      <>
        <p>Ces conditions s’appliquent à toutes les prestations vendues sous la marque La Team Comm. Elles s’adressent aux clubs, aux associations sportives et aux professionnels&nbsp;; les prestations ne sont pas proposées aux particuliers.</p>
        <p>Elles sont remises avec chaque devis. Accepter le devis, c’est accepter ces conditions, dans leur version en vigueur à cette date. Si le devis prévoit autre chose, c’est le devis qui s’applique.</p>
      </>
    ),
  },
  {
    title: "Commande",
    body: (
      <>
        <p>Les formulaires du site servent à prendre contact&nbsp;: envoyer une demande ne vous engage à rien. Après un échange, le prestataire vous adresse un devis gratuit, valable 30 jours.</p>
        <p>Le contrat est conclu lorsque le client accepte le devis par écrit&nbsp;: signature, ou accord exprès par e-mail. La personne qui accepte le devis garantit qu’elle a le pouvoir d’engager le club.</p>
      </>
    ),
  },
  {
    title: "Prix",
    body: (
      <>
        <p>Les prix sont exprimés en euros. Les tarifs affichés sur le site sont indicatifs&nbsp;: seul le prix du devis accepté engage les parties.</p>
        <p>{eclipsia.nom} comme {agoria.nom} relèvent de la franchise en base de TVA&nbsp;: les prix indiqués sont nets, sans TVA ({eclipsia.tva}).</p>
        <p>Les remises annoncées sur le site s’appliquent ainsi&nbsp;:</p>
        <ul>
          <li>packs de communication mensuels&nbsp;: −{remise("demi")}&nbsp;% pour un engagement d’une demi-saison (cinq mois), −{remise("saison")}&nbsp;% pour une saison complète (dix mois)&nbsp;;</li>
          <li>Pack Grand Chelem&nbsp;: −{grandChelem.siteOff}&nbsp;% sur le site commandé en même temps qu’un pack de communication.</li>
        </ul>
        <p>Sauf mention au devis, le prix ne comprend pas les déplacements au-delà de la zone prévue, les impressions et les achats d’espace publicitaire. Les tarifs peuvent évoluer d’une saison à l’autre, jamais pendant un engagement en cours.</p>
      </>
    ),
  },
  {
    title: "Durée et résiliation",
    body: (
      <>
        <p><strong>Formule au mois.</strong> Elle se poursuit de mois en mois. Chaque partie peut y mettre fin par e-mail, avec un préavis de 30 jours&nbsp;; les prestations réalisées pendant le préavis sont facturées normalement. Le premier mois est un mois pilote&nbsp;: le client peut arrêter à son terme, sans préavis ni frais, en prévenant par e-mail avant la fin du mois.</p>
        <p><strong>Demi-saison et saison complète.</strong> L’engagement est ferme pour la durée choisie, en contrepartie de la remise. Il s’arrête à son terme, sans reconduction automatique. Si le client y met fin plus tôt, le préavis de 30 jours s’applique et la remise n’est plus acquise&nbsp;: les mois déjà facturés sont régularisés au tarif mensuel sans remise.</p>
        <p><strong>Manquement.</strong> Si l’une des parties manque gravement à ses obligations et ne corrige pas la situation dans les 15 jours suivant une mise en demeure écrite, l’autre peut résilier le contrat sans préavis.</p>
        <p><strong>Prestations ponctuelles.</strong> Une prestation ponctuelle commandée ne peut plus être annulée. Si le client y renonce malgré tout, le travail déjà réalisé reste dû.</p>
      </>
    ),
  },
  {
    title: "Facturation et paiement",
    body: (
      <>
        <ul>
          <li><strong>Communication ({eclipsia.nom}).</strong> Formules mensuelles&nbsp;: facture émise en fin de mois, pour le mois écoulé. Prestations ponctuelles, dont le Kit Club&nbsp;: facture émise à la livraison. Les factures sont payables à réception.</li>
          <li><strong>Sites web ({agoria.nom}).</strong> Facture émise à la livraison du site, payable sous 14 jours. L’option Suivi est facturée chaque mois.</li>
        </ul>
        <p>Le paiement se fait par virement bancaire, aux coordonnées indiquées sur la facture. Aucun acompte n’est demandé, sauf mention contraire au devis. Aucun escompte n’est accordé pour paiement anticipé.</p>
        <p><strong>Retard de paiement.</strong> Toute somme non payée à l’échéance porte intérêt, de plein droit, au taux de trois fois le taux d’intérêt légal. Le client professionnel doit en outre une indemnité forfaitaire de 40&nbsp;€ pour frais de recouvrement (articles L. 441-10 et D. 441-5 du Code de commerce). Après une relance restée sans effet pendant 8 jours, le prestataire peut suspendre les prestations en cours jusqu’au paiement.</p>
      </>
    ),
  },
  {
    title: "Réalisation et délais",
    body: (
      <>
        <p>Le prestataire réalise les prestations avec soin, selon le calendrier prévu au devis. Sauf engagement écrit contraire, les délais sont indicatifs. Ils courent à partir du moment où le client a fourni tous les éléments nécessaires (logo, photos, textes, accès aux comptes, calendrier des rencontres) et sont prolongés d’autant s’il tarde à les fournir.</p>
        <p>Si une rencontre est reportée ou annulée, la prestation prévue est reportée sur une autre rencontre, d’un commun accord.</p>
        <p>Pour un site, le client valide la maquette avant la réalisation. Les demandes qui modifient une maquette déjà validée font l’objet d’un devis complémentaire.</p>
        <p>Sans remarque écrite du client dans les 15 jours suivant une livraison, la prestation est réputée conforme.</p>
        <p>Le prestataire peut confier tout ou partie de la réalisation à des créateurs indépendants de La Team Comm. Il reste seul responsable de la prestation envers le client.</p>
      </>
    ),
  },
  {
    title: "Engagements du club",
    body: (
      <>
        <p>Le client désigne un interlocuteur, fournit à temps les éléments et les accès nécessaires, et répond aux demandes de validation. Il garantit qu’il a le droit d’utiliser ce qu’il fournit&nbsp;: logos, photos, musiques, logos de ses partenaires. Les comptes de réseaux sociaux restent ceux du club.</p>
        <p><strong>Droit à l’image.</strong> Le club recueille l’autorisation des personnes filmées ou photographiées (licenciés, encadrants, bénévoles) et, pour les mineurs, celle de leurs représentants légaux. Le prestataire fournit un modèle d’autorisation et ne publie que les personnes que le club lui a signalées comme autorisées. Le club prévient sans délai de tout retrait d’autorisation&nbsp;; le contenu concerné est alors retiré.</p>
      </>
    ),
  },
  {
    title: "Propriété intellectuelle",
    body: (
      <>
        <p>Les créations (visuels, affiches, photos, vidéos, identité visuelle, site) restent la propriété du prestataire jusqu’au paiement complet de la facture correspondante.</p>
        <p>À ce paiement, le prestataire cède au client, à titre exclusif, les droits de reproduction, de représentation et d’adaptation sur les créations livrées, pour la communication du club, sur tous supports (réseaux sociaux, site internet, impression, affichage, presse), dans le monde entier et pour toute la durée légale de protection des droits d’auteur.</p>
        <p>Ne sont pas cédés&nbsp;:</p>
        <ul>
          <li>les méthodes, outils et gabarits du prestataire. Les modèles du Kit Club sont remis au club pour son propre usage&nbsp;: il ne peut ni les revendre ni les transmettre à un autre club&nbsp;;</li>
          <li>les fichiers de travail et les rushes, sauf mention au devis&nbsp;;</li>
          <li>les éléments de tiers (polices, musiques, banques d’images, composants logiciels), qui restent soumis à leurs propres licences.</li>
        </ul>
        <p><strong>Références.</strong> Sauf opposition écrite du client, le prestataire et La Team Comm peuvent présenter les réalisations et citer le nom et le logo du club sur leurs sites, leurs réseaux sociaux et leurs supports commerciaux.</p>
      </>
    ),
  },
  {
    title: "Sites web",
    body: (
      <>
        <p>Le nom de domaine est enregistré au nom du club, qui en reste titulaire. Une fois le prix payé, le site appartient au club, dans les conditions de l’article précédent.</p>
        <p>Le club est l’éditeur de son site&nbsp;: il répond de son contenu, de ses mentions légales et des données personnelles qu’il y collecte, par exemple avec le formulaire d’inscription.</p>
        <p>Sans l’option Suivi, l’hébergement, le renouvellement du nom de domaine, les mises à jour et les sauvegardes sont à la charge du club après la mise en ligne. Avec l’option Suivi, {agoria.nom} s’en charge et réalise les petites modifications demandées. L’option est sans engagement&nbsp;: chaque partie peut y mettre fin avec un préavis de 30 jours. {agoria.nom} remet alors au club les fichiers du site et les accès nécessaires pour le reprendre.</p>
        <p>Les anomalies de fonctionnement signalées dans les 30 jours suivant la mise en ligne sont corrigées sans frais.</p>
      </>
    ),
  },
  {
    title: "Responsabilité",
    body: (
      <>
        <p>Le prestataire est tenu d’une obligation de moyens. Il ne garantit aucun résultat chiffré&nbsp;: nombre d’abonnés, de vues, de visites, de licenciés ou de partenaires. Les chiffres présentés sur le site sont ceux d’un club suivi et ne valent pas engagement.</p>
        <p>Il ne répond ni des décisions des plateformes (changement de règles, baisse de visibilité, suspension ou suppression d’un compte), ni des contenus fournis ou demandés par le client, ni d’un événement de force majeure.</p>
        <p>Dans les limites permises par la loi, sa responsabilité est limitée aux dommages directs et au montant payé par le client pour la prestation concernée&nbsp;; pour une formule mensuelle, au montant payé sur les douze derniers mois.</p>
        <p>{agoria.nom} est couverte par une assurance de responsabilité civile professionnelle (contrat n°&nbsp;RCPH278371808).</p>
      </>
    ),
  },
  {
    title: "Droit de rétractation",
    body: (
      <>
        <p>Les prestations s’adressent à des clubs et à des professionnels&nbsp;: en principe, la commande est ferme dès l’acceptation du devis.</p>
        <p>La loi prévoit une exception (article L. 221-3 du Code de la consommation). Lorsque le devis est signé hors des locaux du prestataire, par exemple au club, que le client emploie cinq salariés au plus et que la prestation n’entre pas dans son activité principale, il dispose de 14 jours à compter de la signature pour se rétracter, sans motif ni frais.</p>
        <p>Pour l’exercer, il suffit d’écrire au prestataire concerné, par e-mail ou par courrier, avant la fin du délai. Par exemple&nbsp;: «&nbsp;Je vous notifie la rétractation du club … pour le contrat portant sur …, accepté le …&nbsp;», suivi du nom et de la qualité du signataire, et de la date.</p>
        <p>Les prestations ne commencent qu’après ce délai, sauf si le client demande par écrit un démarrage immédiat. Dans ce cas, s’il se rétracte, il paie la part déjà réalisée (article L. 221-25)&nbsp;; et il ne peut plus se rétracter une fois la prestation entièrement exécutée, s’il a reconnu perdre ce droit (article L. 221-28).</p>
      </>
    ),
  },
  {
    title: "Données personnelles",
    body: (
      <>
        <p>Chaque prestataire utilise les coordonnées de ses interlocuteurs au club pour établir les devis, réaliser les prestations et tenir sa comptabilité. Les factures sont conservées dix ans.</p>
        <p>Les images et les informations de licenciés que le club lui confie ne sont utilisées que pour les prestations commandées, selon les instructions du club.</p>
        <p>Le détail des traitements et de vos droits figure dans les <Link href="/mentions-legales">mentions légales</Link>.</p>
      </>
    ),
  },
  {
    title: "Litiges",
    body: (
      <>
        <p>Ces conditions sont soumises au droit français. En cas de difficulté, écrivez d’abord au prestataire concerné&nbsp;: les parties cherchent une solution amiable.</p>
        <p>Faute d’accord dans les 30 jours, le litige est porté devant les tribunaux français compétents.</p>
      </>
    ),
  },
];

export default function Cgv() {
  return (
    <Legal title="Conditions générales de vente" updated={miseAJour} articles={articles}
      intro={<p>Les règles qui s’appliquent quand un club commande une prestation à La Team Comm&nbsp;: qui vous facture, comment se passe la commande, ce que vous payez et ce qui vous appartient.</p>} />
  );
}
