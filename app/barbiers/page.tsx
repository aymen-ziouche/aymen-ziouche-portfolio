import type { Metadata } from "next";
import "./barbiers.css";
import ApercuForm from "./ApercuForm";

const title = "Site pour barbier dès 149 € + Rekut, le carnet et la paie du salon | Aymen Ziouche";
const description =
  "Site internet pour barbershop livré en 7 jours, dès 149 €. En plus : Rekut, qui remplace le cahier, calcule la paie des barbiers et prépare les PDF pour le comptable, et une carte de fidélité. Aperçu gratuit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/barbiers" },
  openGraph: { title, description, url: "https://ziouche.dev/barbiers", locale: "fr_FR", type: "website" },
  robots: { index: true, follow: true },
};

type Pack = {
  name: string;
  line: string;
  price: string;
  month: string;
  alt: string;
  base?: string;
  items: string[];
  hot?: boolean;
};

const packs: Pack[] = [
  {
    name: "Essentiel",
    line: "Votre site",
    price: "149 €",
    month: "puis 15 € par mois",
    alt: "ou 29 € par mois sans frais de départ",
    items: [
      "Un site d’une page, rapide sur téléphone",
      "Vos prestations et vos prix",
      "Vos photos, vos horaires, votre adresse et le plan",
      "Un bouton Réserver : WhatsApp, Planity ou appel",
      "Nom de domaine et hébergement compris",
      "Prix et horaires changés sur simple message",
    ],
  },
  {
    name: "Pro",
    line: "Votre site + votre carnet de salon",
    price: "249 €",
    month: "puis 25 € par mois",
    alt: "ou 39 € par mois sans frais de départ",
    base: "Tout l’Essentiel, plus :",
    items: [
      "Rekut : le cahier du salon, sur tablette ou sur le téléphone de chaque barbier",
      "La paie de chaque barbier calculée : pourcentage, salaire ou location de fauteuil",
      "Ventes de produits et pourboires notés, vos charges, ce qui reste au salon",
      "Le bilan du mois en PDF le 1er, pour vous et le comptable",
      "Votre fiche Google remise à neuf",
      "Le site en anglais pour les touristes",
    ],
    hot: true,
  },
  {
    name: "Signature",
    line: "Site pro + Rekut + fidélité",
    price: "dès 490 €",
    month: "puis 25 € par mois",
    alt: "devis selon le nombre de pages",
    base: "Tout le Pro, plus :",
    items: [
      "Un site sur plusieurs pages, au design unique",
      "Une page équipe et une galerie photo",
      "Vos photos retouchées",
      "La carte de fidélité pour vos clients",
    ],
  },
];

// what each pack gets, row by row
const table: [string, string | boolean, string | boolean, string | boolean][] = [
  ["Site internet", "1 page", "1 page, français + anglais", "Plusieurs pages, design unique"],
  ["Prestations, prix, photos, horaires, plan", true, true, true],
  ["Bouton Réserver (WhatsApp, Planity, appel)", true, true, true],
  ["Nom de domaine + hébergement", true, true, true],
  ["Prix et horaires changés sur message", true, true, true],
  ["Fiche Google remise à neuf", false, true, true],
  ["Rekut : carnet sur tablette ou téléphones", false, true, true],
  ["Paie calculée (%, salaire, location)", false, true, true],
  ["Ventes de produits (cire, huile…) + commission", false, true, true],
  ["Charges, résultat, PDF pour le comptable", false, true, true],
  ["Page équipe + galerie", false, false, true],
  ["Photos retouchées", false, false, true],
  ["Carte de fidélité clients", false, false, true],
  ["Création", "149 €", "249 €", "dès 490 €"],
  ["Chaque mois", "15 €", "25 €", "25 €"],
];

const faq = [
  ["J’ai déjà Planity ou Booksy.", "On le garde : le bouton Réserver renvoie vers votre page Planity. Le site, c’est votre vitrine à vous, à votre nom. Sur Google, vos clients vous trouvent à votre nom, pas au milieu des salons concurrents."],
  ["Instagram, ça ne suffit pas ?", "Instagram, c’est pour ceux qui vous connaissent déjà. Les nouveaux clients tapent « barbier + quartier » sur Google. Sans site, ils ne voient que votre fiche, à côté de celles de vos voisins."],
  ["Rekut, il me faut quoi ?", "Une tablette ou un vieux téléphone posé au comptoir. Pas de tablette ? Chaque barbier note ses clients sur son propre téléphone, avec son accès à lui. Rien à installer : je prépare vos barbiers, leur paie (pourcentage, salaire ou location de fauteuil) et vos prix. Rekut note les prestations, pas les paiements : votre caisse ne change pas."],
  ["Les barbiers voient les chiffres des autres ?", "Non. Sur son téléphone, chaque barbier ne voit que ses clients et ses chiffres. La tablette reste bloquée sur l’écran du comptoir. Le carnet, la paie, les charges et les rapports s’ouvrent avec votre code à vous, et vous retirez un accès en un geste."],
  ["Et mon comptable ?", "Le 1er de chaque mois, le bilan est prêt en PDF : chiffre par jour avec la TVA, produits vendus, paie de chaque barbier, charges, ce qui reste au salon. Aussi en fichier Excel. Une fiche par barbier, à signer, si vous voulez."],
  ["Vous travaillez d’où ?", "D’Algérie, à distance. Tout se fait par écrit sur WhatsApp, quand vous avez un moment entre deux clients. Mon frère est barbier à Paris : c’est avec lui que je teste chaque site et la tablette."],
  ["On peut se parler en quelle langue ?", "Français, arabe ou anglais, par messages WhatsApp. Pas besoin de bloquer un rendez-vous : vous répondez quand vous avez le temps, et tout reste écrit (prix, choix, délais)."],
  ["Comment je paie ?", "50 % au départ par virement, 50 % à la mise en ligne. Puis la mensualité par virement permanent. Payé à l’année : 2 mois offerts."],
  ["Et si j’arrête ?", "Sans engagement si vous avez payé la création, 1 mois de préavis. Le nom de domaine est à votre nom : vous le gardez, avec vos textes et vos photos."],
  ["C’est quoi l’aperçu gratuit ?", "Je prépare la page d’accueil de votre futur site avec vos vraies photos et votre fiche Google. Vous la regardez sur votre téléphone. Si elle ne vous plaît pas, vous ne payez rien."],
];

const Cell = ({ v }: { v: string | boolean }) =>
  v === true ? <span className="bb-yes" aria-label="Inclus">✓</span> : v === false ? <span className="bb-no" aria-label="Non inclus">—</span> : <span>{v}</span>;

export default function Barbiers() {
  return (
    <div className="bb" lang="fr">
      <header className="bb-top">
        <a href="/barbiers" className="bb-logo">Aymen<span>·</span>pour barbiers</a>
        <nav className="bb-nav">
          <a href="#offre" className="bb-hide-sm">L’offre</a>
          <a href="#prix" className="bb-hide-sm">Prix</a>
          <a href="#apercu" className="bb-btn bb-sm">Aperçu gratuit</a>
        </nav>
      </header>

      <section className="bb-hero">
        <div className="bb-hero-txt">
          <h1>
            Vos clients vous cherchent sur Google.
            <em> Ils tombent sur vos voisins.</em>
          </h1>
          <p>
            Je fais le site de votre salon en 7 jours, dès 149 €. Et pour aller plus loin : Rekut, qui
            remplace le cahier et calcule la paie de vos barbiers, puis une carte de fidélité.
          </p>
          <div className="bb-ctas">
            <a href="#apercu" className="bb-btn">Recevoir mon aperçu gratuit</a>
            <a href="#prix" className="bb-btn bb-ghost">Voir les 3 formules</a>
          </div>
        </div>

        <div className="bb-compare" aria-label="Avant et après">
          <div className="bb-card bb-before">
            <div className="bb-search">barbier montreuil</div>
            <div className="bb-res">
              <b>Votre salon</b>
              <span className="bb-stars">★★★★★ 4,8 (212)</span>
              <span>Barbier · 12 rue …</span>
              <span className="bb-miss">Site Web : aucun</span>
            </div>
            <div className="bb-res bb-dim"><b>Le salon d’en face</b><span>★★★★☆ 4,3 · Site Web ✓ · Réserver ✓</span></div>
            <p className="bb-cap">Aujourd’hui</p>
          </div>
          <div className="bb-card bb-after">
            <div className="bb-phone">
              <div className="bb-ph-hero">VOTRE<br />SALON</div>
              <div className="bb-ph-row"><span>Dégradé</span><b>20 €</b></div>
              <div className="bb-ph-row"><span>Coupe + barbe</span><b>28 €</b></div>
              <div className="bb-ph-cta">Réserver sur WhatsApp</div>
            </div>
            <p className="bb-cap">Dans 7 jours</p>
          </div>
        </div>
      </section>

      <section className="bb-offer" id="offre">
        <h2 className="bb-h">Ce que vous recevez</h2>
        <p className="bb-lede">Quatre outils. Chaque formule en ajoute. Voici exactement ce que fait chacun.</p>

        <div className="bb-blocks">
          <article className="bb-block">
            <div className="bb-bk-head">
              <span className="bb-num">1</span>
              <div>
                <h3>Votre site</h3>
                <p className="bb-in">Dans les 3 formules</p>
              </div>
            </div>
            <div className="bb-bk-art" aria-hidden="true">
              <div className="bb-mini-ph">
                <div className="bb-mp-hero">BARBER<br />N°1</div>
                <div className="bb-mp-row"><span>Coupe</span><b>18 €</b></div>
                <div className="bb-mp-row"><span>Barbe</span><b>12 €</b></div>
                <div className="bb-mp-cta">Réserver</div>
              </div>
            </div>
            <ul>
              <li>Vos prestations et vos prix, vos photos, vos horaires, votre adresse et le plan.</li>
              <li>Un gros bouton Réserver qui ouvre WhatsApp, Planity ou l’appel.</li>
              <li>À votre nom (par exemple <b>barbernumberone.fr</b>), rapide sur téléphone.</li>
              <li>Je m’occupe de l’hébergement. Vos prix changent ? Un message, c’est fait.</li>
            </ul>
          </article>

          <article className="bb-block">
            <div className="bb-bk-head">
              <span className="bb-num">2</span>
              <div>
                <h3>Votre fiche Google</h3>
                <p className="bb-in">Pro et Signature</p>
              </div>
            </div>
            <div className="bb-bk-art" aria-hidden="true">
              <div className="bb-g">
                <b>Barber Number One</b>
                <span className="bb-stars">★★★★★ 4,8</span>
                <span>Ouvert · Ferme à 20:00</span>
                <div className="bb-g-btns"><i>Site Web</i><i>Itinéraire</i><i>Appeler</i></div>
              </div>
            </div>
            <ul>
              <li>Je remets à neuf la fiche qui s’affiche quand on tape votre nom ou « barbier + quartier ».</li>
              <li>Horaires justes, catégories, description, vos meilleures photos.</li>
              <li>Le lien vers votre site et vers la réservation.</li>
              <li>Votre site existe aussi en anglais pour les touristes.</li>
            </ul>
          </article>

          <article className="bb-block bb-dark" id="comptoir">
            <div className="bb-bk-head">
              <span className="bb-num">3</span>
              <div>
                <h3>Rekut</h3>
                <p className="bb-in">Pro et Signature</p>
              </div>
            </div>
            <div className="bb-bk-art" aria-hidden="true">
              <div className="bb-tab">
                <div className="bb-tab-scr">
                  <p className="bb-tab-k">2 / 2 · Yanis</p>
                  <p className="bb-tab-q">Qu’est-ce que tu as fait ?</p>
                  <div className="bb-tab-grid">
                    <span>Coupe<b>18 €</b></span>
                    <span className="on">Coupe + barbe<b>25 €</b></span>
                    <span>Dégradé<b>20 €</b></span>
                    <span>Barbe<b>12 €</b></span>
                    <span className="on">Contours<b>8 €</b></span>
                    <span>Sourcils<b>5 €</b></span>
                  </div>
                  <div className="bb-tab-bar"><span>33 €</span><em>Valider</em></div>
                </div>
              </div>
            </div>
            <ul>
              <li>Après chaque client, le barbier touche ce qu’il a fait. Trois secondes. Sur la tablette du comptoir ou sur son téléphone.</li>
              <li>Pourcentage, salaire avec prime ou location de fauteuil : la paie de chacun est calculée.</li>
              <li>Loyer, électricité, produits : vous voyez ce qui reste vraiment au salon, TVA mise de côté.</li>
              <li>Cire, huile, shampoing : la vente va au salon, le barbier touche sa commission. Le pourboire reste à lui.</li>
              <li>Le bilan du mois en PDF le 1er. Chaque barbier ne voit que ses chiffres.</li>
            </ul>
            <a href="https://rekut-app.vercel.app/demo" className="bb-btn bb-red" target="_blank" rel="noopener">Essayer la démo</a>
          </article>

          <article className="bb-block">
            <div className="bb-bk-head">
              <span className="bb-num">4</span>
              <div>
                <h3>La carte de fidélité</h3>
                <p className="bb-in">Signature</p>
              </div>
            </div>
            <div className="bb-bk-art" aria-hidden="true">
              <div className="bb-loy">
                <div className="bb-loy-top"><b>BARBER N°1</b><span>Carte fidélité</span></div>
                <div className="bb-loy-dots">
                  {Array.from({ length: 10 }, (_, i) => (
                    <i key={i} className={i < 7 ? "on" : i === 9 ? "gift" : ""}>{i === 9 ? "★" : ""}</i>
                  ))}
                </div>
                <p>Encore 3 coupes, la 10e est offerte</p>
              </div>
            </div>
            <ul>
              <li>Une carte dans le téléphone du client, à votre nom et à vos couleurs.</li>
              <li>Chaque coupe ajoute un tampon. Vous choisissez la règle : la 10e offerte, une barbe offerte…</li>
              <li>Plus de cartes en carton perdues : le client la retrouve toujours dans son téléphone.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="bb-prix" id="prix">
        <h2 className="bb-h">Trois formules. Les prix, clairement.</h2>
        <div className="bb-packs">
          {packs.map((p) => (
            <article key={p.name} className={p.hot ? "bb-pack bb-hot" : "bb-pack"}>
              {p.hot && <span className="bb-badge">Le plus choisi</span>}
              <h3>{p.name}</h3>
              <p className="bb-line">{p.line}</p>
              <p className="bb-price">{p.price}</p>
              <p className="bb-month">{p.month}</p>
              {p.base && <p className="bb-base">{p.base}</p>}
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="bb-alt">{p.alt}</p>
              <a href="#apercu" className={p.hot ? "bb-btn bb-red bb-full" : "bb-btn bb-full"}>Choisir {p.name}</a>
            </article>
          ))}
        </div>

        <h3 className="bb-sub">Tout comparer</h3>
        <div className="bb-table-wrap">
          <table className="bb-table">
            <colgroup><col className="bb-c1" /><col /><col /><col /></colgroup>
            <thead>
              <tr>
                <th scope="col"><span className="bb-sr">Ce qui est inclus</span></th>
                <th scope="col">Essentiel</th>
                <th scope="col" className="bb-th-hot">Pro</th>
                <th scope="col">Signature</th>
              </tr>
            </thead>
            <tbody>
              {table.map(([label, a, b, c]) => (
                <tr key={label} className={label === "Création" || label === "Chaque mois" ? "bb-tr-price" : undefined}>
                  <th scope="row">{label}</th>
                  <td><Cell v={a} /></td>
                  <td className="bb-td-hot"><Cell v={b} /></td>
                  <td><Cell v={c} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="bb-small">Options : logo 90 € · une langue en plus 60 € · retouche de 20 photos 40 €. Payé à l’année : 2 mois offerts. Pour Rekut : une tablette ou un vieux téléphone au comptoir, ou simplement le téléphone de chaque barbier.</p>
      </section>

      <section className="bb-steps">
        <h2 className="bb-h">Comment ça se passe</h2>
        <ol>
          <li><b>Aperçu gratuit</b><span>Je prépare votre page d’accueil avec vos photos. Vous regardez, sans engagement.</span></li>
          <li><b>On choisit la formule</b><span>Par messages WhatsApp, à votre rythme. Acompte de 50 %, vous m’envoyez vos prix, vos photos et vos barbiers sur WhatsApp.</span></li>
          <li><b>7 jours</b><span>Première version en ligne, deux séries de retouches comprises. Avec Pro ou Signature, la tablette est prête avec vos barbiers et vos prix.</span></li>
          <li><b>En ligne</b><span>Solde à la mise en ligne. Ensuite je m’occupe de tout : hébergement, domaine, modifications.</span></li>
        </ol>
      </section>

      <section className="bb-me">
        <div>
          <h2 className="bb-h">Qui fait votre site</h2>
          <p>
            Je m’appelle Aymen. Je développe des applications depuis des années, dont une utilisée par plus d’un million de
            personnes chez EasyA. Mon frère est barbier à Paris : c’est en l’écoutant que j’ai compris ce qu’un salon attend.
            Des prix clairs, un bouton pour réserver, et plus de cahier au comptoir.
          </p>
          <p><a href="https://ziouche.dev">Mon portfolio</a></p>
        </div>
      </section>

      <section className="bb-faq">
        <h2 className="bb-h">Questions fréquentes</h2>
        {faq.map(([q, a]) => (
          <details key={q}><summary>{q}</summary><p>{a}</p></details>
        ))}
      </section>

      <section className="bb-form" id="apercu">
        <h2 className="bb-h">Votre aperçu gratuit</h2>
        <p>Donnez-moi le nom du salon, je prépare votre page avec vos photos et je vous l’envoie sous 48 h. Rien à payer. On parle de la formule après.</p>
        <ApercuForm />
      </section>

      <footer className="bb-foot">
        <p>Aymen Ziouche · développeur web indépendant · <a href="mailto:aymen@ziouche.dev">aymen@ziouche.dev</a></p>
      </footer>
    </div>
  );
}
