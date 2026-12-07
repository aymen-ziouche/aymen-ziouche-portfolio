import type { Metadata } from "next";
import "./barbiers.css";
import ApercuForm from "./ApercuForm";

const title = "Site pour barbier dès 390 € · livré en 7 jours | Aymen Ziouche";
const description =
  "Site internet pour barbershop : vos prix, vos photos, vos avis Google et un rappel automatique « ça fait 20 jours ». Livré en 7 jours, dès 390 €. Aperçu gratuit.";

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
    price: "390 €",
    month: "puis 29 €/mois",
    alt: "ou 59 €/mois sans frais de départ",
    items: ["Site une page, rapide sur mobile", "Prix, photos, horaires, plan", "Bouton WhatsApp ou RDV", "Fiche Google remise à neuf", "Carte QR pour les avis"],
  },
  {
    name: "Pro",
    line: "Être réservé",
    price: "790 €",
    month: "puis 59 €/mois",
    alt: "ou 99 €/mois sans frais de départ",
    items: ["Tout l’Essentiel, sur plusieurs pages", "Demandes de RDV sur votre WhatsApp", "Demande d’avis Google après chaque coupe", "Rappel « ça fait 20 jours » à vos clients", "1 publication Google par mois"],
    hot: true,
  },
  {
    name: "Signature",
    line: "Se démarquer",
    price: "dès 1 190 €",
    month: "puis 79 €/mois",
    alt: "design unique, animé, sur mesure",
    items: ["Tout le pack Pro", "Site sur mesure, unique dans votre quartier", "Photos retouchées", "Version anglais ou arabe"],
  },
];

const faq = [
  ["J’ai déjà Planity ou Booksy.", "On le garde : le bouton de réservation renvoie vers votre page Planity. Le site, c’est votre vitrine à vous, à votre nom, que Google met en avant. Et Planity ne relance pas vos clients au bout de 20 jours."],
  ["Instagram, ça ne suffit pas ?", "Instagram, c’est pour ceux qui vous connaissent déjà. Les nouveaux clients tapent « barbier + quartier » sur Google. Sans site, ils ne voient que votre fiche, à côté de celles de vos voisins."],
  ["Vous travaillez d’où ?", "D’Algérie, à distance. Tout se fait sur WhatsApp et au téléphone. Mon frère est barbier à Paris : son salon est le premier à utiliser l’outil d’avis et de rappels."],
  ["Comment je paie ?", "50 % au départ par virement, 50 % à la mise en ligne. Puis la mensualité par virement permanent. Payé à l’année : 2 mois offerts."],
  ["Et si j’arrête ?", "Sans engagement si vous avez payé la création, 1 mois de préavis. Le nom de domaine est à votre nom : vous le gardez, avec vos textes et vos photos."],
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
            Un site à votre nom, vos prix, vos photos, vos avis Google, et un petit rappel automatique
            « ça fait 20 jours » pour que vos clients reviennent. Livré en 7 jours, dès 390 €.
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
        <div><h2>Faire revenir</h2><p>Après la coupe, le client reçoit le lien pour laisser un avis. 20 jours plus tard : « ça pousse ? on vous attend ». Les fidèles reviennent plus souvent.</p></div>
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
        <p className="bb-small">Options : carte des prix QR 90 € · logo 150 € · langue en plus 120 €. Nom de domaine compris la 1re année. Payé à l’année : 2 mois offerts.</p>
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
            personnes chez EasyA. Mon frère est barbier à Paris : c’est en l’écoutant que j’ai construit Rekut, l’outil d’avis
            Google et de rappels « 20 jours » inclus dans le pack Pro.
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
