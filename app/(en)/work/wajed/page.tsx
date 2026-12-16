import Read, { Shot } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/work/wajed";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path} aside={<div className="hero-c"><a className="btn" href="https://wajed-dz.vercel.app/demo">Open the demo</a></div>}>
      <p>Walk into a phone repair shop in Algeria and you will see the system: a paper ticket, a drawer of phones, and a man answering &ldquo;is it ready?&rdquo; all afternoon. Wajed, which means &ldquo;ready&rdquo;, answers that question for him.</p>
      <Shot src="/two/work/wajed.webp" alt="The shop's dashboard, with demo data" />
      <h2>What I made</h2>
      <ul>
        <li>A workshop board with every device in the shop, from received to ready.</li>
        <li>A tracking page for the customer, opened from a WhatsApp link. No account, no app.</li>
        <li>Printed tickets and labels, a cash book, stock and counter sales.</li>
        <li>French, Arabic and English, switchable at any moment.</li>
        <li>It installs on a phone like an app and can send notifications.</li>
      </ul>
      <h2>The decisions that mattered</h2>
      <h3>WhatsApp, not e-mail</h3>
      <p>Customers here don&apos;t check e-mail for a phone repair. The shop taps once, WhatsApp opens with the message already written and the tracking link in it.</p>
      <h3>Arabic is a first language, not a translation</h3>
      <p>The layout mirrors, but ticket numbers, phone numbers and prices must not. Getting that right took real work, and I wrote it down in <a href="/blog/arabic-french-english-one-app">Arabic, French and English in one app</a>.</p>
      <h3>Built for the counter, not the office</h3>
      <p>The person using it is standing up, often on a phone, with a customer waiting. Creating a ticket comes first everywhere.</p>
      <h2>What it runs on</h2>
      <p>SvelteKit, TypeScript, Drizzle and Postgres. I designed it, wrote it and run it alone.</p>
    </Read>
  );
}
