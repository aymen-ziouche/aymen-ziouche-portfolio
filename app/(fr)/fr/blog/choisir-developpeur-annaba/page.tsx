import Read from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/fr/blog/choisir-developpeur-annaba";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p>Je suis développeur à Annaba, donc j&apos;ai un intérêt dans cette histoire. J&apos;ai aussi vu assez de sites abandonnés à moitié pour savoir d&apos;où viennent les problèmes : rarement du code, presque toujours de ce que personne n&apos;a demandé au début.</p>
      <p>Posez ces questions à tout le monde, à moi compris.</p>
      <h2>1. Est-ce que je peux ouvrir un de vos projets sur mon téléphone ?</h2>
      <p>Pas une capture d&apos;écran. Une adresse. Ouvrez-la avec votre connexion habituelle et comptez les secondes. Essayez de faire ce que ferait un client : trouver le prix, appeler, réserver.</p>
      <h2>2. Le nom de domaine sera à quel nom ?</h2>
      <p>Au vôtre. C&apos;est la question la plus importante de la liste. Si le domaine est au nom du développeur, votre adresse, vos cartes de visite et votre place sur Google lui appartiennent. Demandez l&apos;accès au compte dès le premier jour.</p>
      <h2>3. Qui va vraiment faire le travail ?</h2>
      <p>Parfois, la personne qui vend ne code pas, et celle qui code ne vous parlera jamais. Ce n&apos;est pas forcément un problème, mais vous devez savoir qui appeler quand quelque chose casse.</p>
      <h2>4. Qu&apos;est-ce qui n&apos;est pas compris dans le prix ?</h2>
      <p>Les textes, les photos, la traduction en arabe, l&apos;hébergement, les corrections après la livraison. Un devis sérieux dit aussi ce qu&apos;il ne couvre pas. Si la réponse est « tout est compris », demandez-la par écrit.</p>
      <h2>5. Combien je paierai chaque année ?</h2>
      <p>Un site a des frais qui reviennent : le domaine, l&apos;hébergement, parfois l&apos;entretien. Une application aussi, avec le compte développeur d&apos;Apple, qui se paie chaque année. Le prix de départ n&apos;est qu&apos;une partie.</p>
      <h2>6. Je verrai quoi, et quand ?</h2>
      <p>La bonne réponse est un lien, dans une ou deux semaines, même incomplet. La mauvaise est « je vous montre quand c&apos;est fini ». Plus vous voyez tôt, moins une erreur coûte cher.</p>
      <h2>7. Comment je change un prix ou une photo tout seul ?</h2>
      <p>Si vous devez appeler quelqu&apos;un pour modifier un horaire pendant le Ramadan, le site sera faux la moitié de l&apos;année. Demandez une démonstration de la partie où vous modifiez.</p>
      <h2>8. Si on arrête de travailler ensemble, je repars avec quoi ?</h2>
      <p>Le code, les accès, les données de vos clients. Un développeur honnête n&apos;est pas vexé par cette question. Il a déjà une réponse.</p>
      <h2>9. Est-ce que j&apos;ai vraiment besoin de ça ?</h2>
      <p>Ma préférée. Un bon développeur vous dira parfois non. Pour un petit commerce qui commence, une fiche Google bien remplie et un compte Instagram à jour valent mieux qu&apos;une application que personne n&apos;installera. Si on vous vend la même chose quelle que soit votre activité, méfiez-vous.</p>
      <h2>Et le prix ?</h2>
      <p>Comparez des devis qui répondent aux mêmes questions. Deux propositions très différentes ne décrivent souvent pas le même travail. Payez par étapes, jamais tout d&apos;avance, et gardez une trace écrite, même un simple message.</p>
      <p>Vous avez un devis sous les yeux et un doute ? <a href="#ask">Envoyez-le-moi</a>. Je vous dirai ce que j&apos;en pense, même si vous travaillez avec un autre.</p>
    </Read>
  );
}
