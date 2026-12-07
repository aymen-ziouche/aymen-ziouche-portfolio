import type { Metadata } from "next";
import "./barbiers.css";
import ApercuForm from "./ApercuForm";

const title = "Site pour barbier dès 149 € · livré en 7 jours | Aymen Ziouche";
const description =
  "Site internet pour barbershop : vos prix, vos photos, vos horaires et un bouton de réservation. Livré en 7 jours, dès 149 €. Aperçu gratuit.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/barbiers" },
  openGraph: { title, description, url: "https://ziouche.dev/barbiers", locale: "fr_FR", type: "website" },
  robots: { index: true, follow: true },
};

const packs = [
  {
    name: "Essentiel",
    line: "Être trouvé",
    price: "149 €",
    month: "puis 15 €/mois",
    alt: "ou 29 €/mois sans frais de départ",
    items: ["Site une page, rapide sur mobile", "Vos prix repris de Planity ou Treatwell", "Photos, horaires, plan", "Bouton WhatsApp ou RDV", "Nom de domaine compris"],
  },
  {
    name: "Pro",
    line: "Site + comptoir",
    price: "249 €",
    month: "puis 25 €/mois",
    alt: "ou 39 €/mois sans frais de départ",
    items: ["Tout l’Essentiel", "Rekut Comptoir : la tablette qui remplace le cahier", "Paie de chaque barbier calculée", "Fiche Google remise à neuf", "Version anglaise pour les touristes", "1 publication Google par mois", "Prix et photos mis à jour chaque mois"],
    hot: true,
  },
  {
    name: "Signature",
    line: "Site + comptoir + fidélité",
    price: "dès 490 €",
    month: "puis 25 €/mois",
    alt: "design unique, sur plusieurs pages",
    items: ["Tout le pack Pro", "Site pro unique, sur plusieurs pages", "Carte de fidélité pour vos clients", "Page équipe et galerie", "Photos retouchées"],
  },
];

const faq = [
  ["J’ai déjà Planity ou Booksy.", "On le garde : le bouton de réservation renvoie vers votre page Planity. Le site, c’est votre vitrine à vous, à votre nom, que Google met en avant. Et vos clients vous trouvent sur Google à votre nom, pas au milieu des salons concurrents."],
  ["Instagram, ça ne suffit pas ?", "Instagram, c’est pour ceux qui vous connaissent déjà. Les nouveaux clients tapent « barbier + quartier » sur Google. Sans site, ils ne voient que votre fiche, à côté de celles de vos voisins."],
  ["Vous travaillez d’où ?", "D’Algérie, à distance. Tout se fait sur WhatsApp et au téléphone. Mon frère est barbier à Paris : c’est avec lui que je teste chaque site."],
  ["Comment je paie ?", "50 % au départ par virement, 50 % à la mise en ligne. Puis la mensualité par virement permanent. Payé à l’année : 2 mois offerts."],
  ["Et si j’arrête ?", "Sans engagement si vous avez payé la création, 1 mois de préavis. Le nom de domaine est à votre nom : vous le gardez, avec vos textes et vos photos."],
  ["Rekut Comptoir, il me faut quoi ?", "Une tablette ou un vieux téléphone posé au comptoir, avec internet. Rekut note les prestations, pas les paiements : votre caisse ne change pas."],
  ["C’est quoi l’aperçu gratuit ?", "Je prépare la page d’accueil de votre futur site avec vos vraies photos et votre fiche Google. Vous la regardez sur votre téléphone. Si elle ne vous plaît pas, vous ne payez rien."],
];

export default function Barbiers() {
  return (
    <div className="bb" lang="fr">
      <header className="bb-top">
        <a href="/barbiers" className="bb-logo">Aymen<span>·</span>sites pour barbiers</a>
        <a href="#apercu" className="bb-btn bb-sm">Aperçu gratuit</a>
      </header>

      <section className="bb-hero">
        <div className="bb-hero-txt">
          <h1>
            Vos clients vous cherchent sur Google.
            <em> Ils tombent sur vos voisins.</em>
          </h1>
          <p>
            Un site à votre nom avec vos vrais prix, vos photos, vos horaires et un bouton pour réserver.
            Livré en 7 jours, dès 149 €.
          </p>
          <div className="bb-ctas">
            <a href="#apercu" className="bb-btn">Recevoir mon aperçu gratuit</a>
            <a href="#prix" className="bb-btn bb-ghost">Voir les prix</a>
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

      <section className="bb-three">
        <div><h2>Être trouvé</h2><p>Votre site et votre fiche Google remis à neuf : prix, horaires, photos, itinéraire. Le client qui cherche « barbier + quartier » vous voit en premier.</p></div>
        <div><h2>Être réservé</h2><p>Un bouton WhatsApp ou Planity partout. Les demandes arrivent sur votre téléphone, sans application à installer.</p></div>
        <div><h2>Parler aux touristes</h2><p>Une version anglaise de votre site et de votre fiche. Le visiteur qui cherche « barber near me » comprend vos prix et réserve sans hésiter.</p></div>
      </section>

      <section className="bb-rekut" id="comptoir">
        <div className="bb-rk-txt">
          <p className="bb-kick">Inclus dans Pro et Signature</p>
          <h2 className="bb-h">Rekut Comptoir. Fini le cahier.</h2>
          <p>
            Une tablette au comptoir. Après chaque client, le barbier touche son nom, puis ce qu’il a fait : les prix sont
            déjà dedans. Vous voyez le chiffre de chaque barbier et sa part, au jour, à la semaine, au mois.
          </p>
          <ul>
            <li>Trois secondes par client, sans rien taper</li>
            <li>Le % de chaque barbier, sa paie calculée</li>
            <li>Les barbiers ne voient que l’écran du comptoir : le reste est protégé par votre code</li>
          </ul>
          <a href="https://rekut-app.vercel.app/demo" className="bb-btn" target="_blank" rel="noopener">Essayer la démo</a>
        </div>
        <div className="bb-tab" aria-hidden="true">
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
      </section>

      <section className="bb-prix" id="prix">
        <h2 className="bb-h">Les prix, clairement.</h2>
        <div className="bb-packs">
          {packs.map((p) => (
            <article key={p.name} className={p.hot ? "bb-pack bb-hot" : "bb-pack"}>
              {p.hot && <span className="bb-badge">Le plus choisi</span>}
              <h3>{p.name}</h3>
              <p className="bb-line">{p.line}</p>
              <p className="bb-price">{p.price}</p>
              <p className="bb-month">{p.month}</p>
              <ul>{p.items.map((i) => <li key={i}>{i}</li>)}</ul>
              <p className="bb-alt">{p.alt}</p>
            </article>
          ))}
        </div>
        <p className="bb-small">Options : logo 90 € · langue en plus 60 € · retouche de 20 photos 40 €. Nom de domaine compris. Payé à l’année : 2 mois offerts.</p>
      </section>

      <section className="bb-steps">
        <h2 className="bb-h">Comment ça se passe</h2>
        <ol>
          <li><b>Aperçu gratuit</b><span>Je prépare votre page d’accueil avec vos photos. Vous regardez, sans engagement.</span></li>
          <li><b>Appel de 10 minutes</b><span>On choisit le pack. Acompte de 50 %, vous m’envoyez vos prix et photos sur WhatsApp.</span></li>
          <li><b>7 jours</b><span>Première version en ligne, deux séries de retouches comprises.</span></li>
          <li><b>En ligne</b><span>Solde à la mise en ligne. Ensuite je m’occupe de tout : hébergement, domaine, modifications.</span></li>
        </ol>
      </section>

      <section className="bb-me">
        <div>
          <h2 className="bb-h">Qui fait votre site</h2>
          <p>
            Je m’appelle Aymen. Je développe des applications depuis des années, dont une utilisée par plus d’un million de
            personnes chez EasyA. Mon frère est barbier à Paris : c’est en l’écoutant que j’ai compris ce qu’un salon attend
            de son site. Des prix clairs, des photos, un bouton pour réserver.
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
        <p>Donnez-moi le nom du salon, je prépare votre page avec vos photos et je vous l’envoie sous 48 h. Rien à payer.</p>
        <ApercuForm />
      </section>

      <footer className="bb-foot">
        <p>Aymen Ziouche · développeur web indépendant · <a href="mailto:aymen@ziouche.dev">aymen@ziouche.dev</a></p>
      </footer>
    </div>
  );
}
