import Read, { Shot } from "@/components/Read";
import { metaOf } from "@/content/registry";
import { EMAIL, WHATSAPP } from "@/lib/content";
import { SITE, homes, person } from "@/lib/seo";

const path = "/fr";
const m = metaOf(path);
export const metadata = { ...m, alternates: { ...m.alternates, languages: homes } };
export default function Page() {
  return (
    <Read
      path={path}
      ld={[{ "@type": "ProfessionalService", "@id": `${SITE}/fr#service`, name: "Aymen Ziouche, développeur web et mobile", url: SITE + path, image: `${SITE}/og.png`, email: `mailto:${EMAIL}`, telephone: "+213699956323", address: { "@type": "PostalAddress", addressLocality: "Annaba", addressCountry: "DZ" }, areaServed: ["Annaba", "Algérie", "France"], availableLanguage: ["fr", "ar", "en"], founder: { "@id": person["@id"] } }]}
      aside={<div className="hero-c"><a className="btn" href={WHATSAPP}>M&apos;écrire sur WhatsApp</a><a className="btn line" href={`mailto:${EMAIL}`}>E-mail</a></div>}
    >
      <p>Je m&apos;appelle Aymen Ziouche. Je conçois et je développe des sites web, des applications mobiles et des logiciels de gestion. Vous parlez à une seule personne, du premier appel à la mise en ligne : c&apos;est moi qui dessine, qui code et qui répond au téléphone.</p>
      <h2>Ce que je fais</h2>
      <h3>Sites web</h3>
      <p>Rapides sur un téléphone avec une connexion moyenne, en français, en arabe et en anglais si vous en avez besoin. Pour un café d&apos;Annaba, j&apos;ai fait un <a href="https://riwaya-coffee.vercel.app">site avec réservations et menu par QR code</a>.</p>
      <h3>Applications mobiles iOS et Android</h3>
      <p>Avec Flutter, une seule application pour les deux systèmes. J&apos;ai été responsable de l&apos;application d&apos;EasyA, plus d&apos;un million de téléchargements. Si vous hésitez sur la technique, lisez <a href="/fr/blog/flutter-ou-natif">Flutter ou natif</a>.</p>
      <h3>Logiciels de gestion</h3>
      <p>Pour remplacer le cahier, les fichiers Excel et les messages perdus. Trois que j&apos;ai créés et que vous pouvez essayer :</p>
      <ul>
        <li><a href="https://wajed-dz.vercel.app">Wajed</a>, pour les réparateurs de téléphones. Le client suit sa réparation depuis WhatsApp.</li>
        <li><a href="https://partance-dz.vercel.app">Partance</a>, pour les agences de voyages : visas, Omra, dossiers et caisse.</li>
        <li><a href="https://rekut-app.vercel.app">Rekut</a>, pour les barbiers en France : le carnet du salon et la paie.</li>
      </ul>
      <Shot src="/two/shots/partance.webp" alt="Partance, le logiciel que j'ai créé pour les agences de voyages" />
      <h2>Comment ça se passe</h2>
      <h3>On parle de votre activité</h3>
      <p>Au téléphone ou autour d&apos;un café à Annaba. Je pose beaucoup de questions sur votre journée, et peu sur la technique.</p>
      <h3>Vous recevez un plan et un prix</h3>
      <p>Par écrit, avec ce qui est compris et ce qui ne l&apos;est pas.</p>
      <h3>Vous voyez avancer</h3>
      <p>Chaque semaine, un lien à ouvrir sur votre téléphone. Pas un rapport.</p>
      <h3>Tout est à vous</h3>
      <p>Le nom de domaine, les comptes et le code. Si un jour vous changez de développeur, vous partez avec.</p>
      <h2>Questions fréquentes</h2>
      <h3>Vous travaillez seulement à Annaba ?</h3>
      <p>Non. J&apos;habite Annaba, et je peux travailler à distance partout en Algérie, en France et ailleurs.</p>
      <h3>Combien coûte un site ou une application ?</h3>
      <p>Cela dépend de ce que le site doit faire, pas du nombre de pages. Après un premier échange, je vous donne un prix écrit. Les <a href="/fr/blog/choisir-developpeur-annaba">9 questions à poser à un développeur</a> vous aideront à comparer les devis, le mien compris.</p>
      <h3>J&apos;ai déjà un site, vous pouvez le reprendre ?</h3>
      <p>Souvent oui. Envoyez-moi l&apos;adresse, je vous dis honnêtement s&apos;il vaut mieux le corriger ou le refaire.</p>
    </Read>
  );
}
