import Read, { Shot } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/work/rekut";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path} aside={<div className="hero-c"><a className="btn" href="https://rekut-app.vercel.app/demo">Open the demo</a></div>}>
      <p>Many barbershops still write every cut in a paper notebook. At the end of the month somebody sits down with a calculator and works out who is owed what. Somebody in my family cuts hair in Paris, so I heard about that notebook a lot. Rekut replaces it.</p>
      <Shot src="/two/work/rekut.webp" alt="The counter screen: the barber taps his name, then the service" w={1180} h={820} />
      <h2>What I made</h2>
      <ul>
        <li>A counter tablet. The barber taps his name, taps the service, confirms. The tablet can be locked so it shows nothing else.</li>
        <li>An owner&apos;s book by day, week and month, per barber.</li>
        <li>Pay worked out three ways, because shops don&apos;t all pay the same: a percentage, a salary with a bonus, or chair rent.</li>
        <li>Shop costs such as rent, products and insurance, then what is really left.</li>
        <li>PDF reports and a spreadsheet export for the accountant.</li>
        <li>A private page for each barber, showing only his own numbers.</li>
      </ul>
      <h2>The decisions that mattered</h2>
      <h3>Three taps, or nobody uses it</h3>
      <p>The barber has scissors in one hand and the next client already sitting down. Anything slower than the notebook loses to the notebook. So the first screen is just names, with big targets.</p>
      <h3>It is a notebook, and it says so</h3>
      <p>In France, software that records payments falls under cash register rules. Rekut doesn&apos;t ask how the client paid. It tracks who did what, which is the part the owner was missing.</p>
      <h3>Pay changes, history doesn&apos;t</h3>
      <p>When a barber moves from 50 to 55 percent in March, February must still add up at 50. Every pay rule has a start date, and the money maths has its own automated tests.</p>
      <h2>What it runs on</h2>
      <p>SvelteKit and TypeScript with a Postgres database. The interface is in French, made for shops in France. If you run one, the <a href="/barbiers">barbershop page</a> explains what you get.</p>
    </Read>
  );
}
