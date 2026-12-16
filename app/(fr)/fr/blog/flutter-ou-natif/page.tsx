import Read from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/fr/blog/flutter-ou-natif";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p>Je fais des applications Flutter depuis 2021. Vous pourriez penser que je vais répondre « Flutter ». Souvent, oui. Mais la première question n&apos;est pas celle-là.</p>
      <h2>D&apos;abord : faut-il une application ?</h2>
      <p>Une application demande un effort à vos clients : la chercher, la télécharger, créer un compte. Ils le feront pour quelque chose qu&apos;ils utilisent chaque semaine. Pour consulter un menu ou prendre un rendez-vous par an, un site web rapide fait mieux, coûte moins cher et s&apos;ouvre depuis un lien WhatsApp.</p>
      <p>Une application se justifie si vos clients reviennent souvent, s&apos;il faut des notifications fiables, si elle doit marcher sans connexion, ou si elle utilise le téléphone lui-même : caméra, Bluetooth, position.</p>
      <h2>La différence, en deux phrases</h2>
      <p>En natif, on écrit deux applications, une pour l&apos;iPhone et une pour Android, dans deux langages. Avec Flutter, on en écrit une seule, qui fonctionne sur les deux.</p>
      <h2>Quand Flutter est le bon choix</h2>
      <ul>
        <li>Vous voulez sortir sur les deux systèmes en même temps.</li>
        <li>Votre équipe est petite, ou c&apos;est une seule personne.</li>
        <li>L&apos;application a son propre style et surtout des écrans, des listes et des formulaires.</li>
        <li>Vous voulez corriger une erreur une fois, pas deux.</li>
      </ul>
      <p>J&apos;ai travaillé sur une application Flutter avec plus d&apos;un million de téléchargements. La technique n&apos;a pas été la limite.</p>
      <h2>Quand le natif vaut son prix</h2>
      <ul>
        <li>Le produit <em>est</em> la technique : montage vidéo, jeu exigeant, réalité augmentée.</li>
        <li>Vous voulez les nouveautés d&apos;Apple ou de Google dès leur sortie.</li>
        <li>Vous avez déjà deux équipes natives qui marchent bien.</li>
      </ul>
      <h2>Ce qu&apos;on oublie de vous dire</h2>
      <h3>Flutter ne supprime pas tout le natif</h3>
      <p>Un widget sur l&apos;écran d&apos;accueil s&apos;écrit en natif, même dans une application Flutter. Pareil pour certaines intégrations Bluetooth ou de paiement. Demandez à votre développeur s&apos;il sait le faire.</p>
      <h3>Il faut quand même tester deux fois</h3>
      <p>Un seul code, mais deux systèmes, et beaucoup de téléphones Android différents. En Algérie, testez sur un téléphone d&apos;entrée de gamme. C&apos;est celui de vos clients.</p>
      <h3>La publication prend du temps</h3>
      <p>Comptes développeur, fiches, vérifications, règles de confidentialité. Prévoyez des semaines, pas un après-midi, surtout pour un premier compte.</p>
      <h2>En résumé</h2>
      <p>Commencez par un site si vos clients viennent rarement. Passez à Flutter quand ils reviennent chaque semaine. Gardez le natif pour les cas où vous savez précisément pourquoi il vous le faut.</p>
      <p>Vous hésitez encore ? <a href="#ask">Racontez-moi votre projet</a> en trois phrases et je vous dis ce que je ferais.</p>
    </Read>
  );
}
