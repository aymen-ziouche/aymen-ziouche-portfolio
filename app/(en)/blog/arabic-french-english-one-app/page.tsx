import Read, { Code } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/blog/arabic-french-english-one-app";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p>In Algeria the same sentence can hold Arabic, French and a phone model. <a href="/work/wajed">Wajed</a>, my software for repair shops, runs in Arabic, French and English, and people switch in the middle of the day. Adding <code>dir=&quot;rtl&quot;</code> took a minute. These are the things that took longer.</p>
      <h2>Prices come apart</h2>
      <p>Put the price <code>8 500</code> in an Arabic sentence and it can show up as <code>500 8</code>. The space splits it into two numbers, and right-to-left text orders them from the right. On a receipt, that is not a cosmetic bug.</p>
      <p>The fix is to tell the browser that the number is one left-to-right piece. There are two invisible characters for that, and they work where you can&apos;t use HTML, like a WhatsApp message:</p>
      <Code>{`
const money = (s: string, lang: Lang) =>
  lang === "ar" ? \`\\u2066\${s}\\u2069 دج\` : \`\${s} DA\`;`}</Code>
      <p>In HTML, the <code>{"<bdi>"}</code> element does the same. I use it around everything a user typed: names, phone models, addresses. You never know which direction the next one will be.</p>
      <h2>&ldquo;Arabic&rdquo; numbers aren&apos;t what Algerians use</h2>
      <p>Ask a browser to format a date in Arabic and, depending on the country, you may get ١٢ instead of 12. Egypt reads those digits. Algeria uses 0 to 9. Be explicit:</p>
      <Code>{`
const locale = { ar: "ar-DZ-u-nu-latn", fr: "fr-FR", en: "en-GB" };`}</Code>
      <p>The <code>nu-latn</code> part asks for Latin digits. The country matters too: month names differ between Algiers and Cairo.</p>
      <h2>Forget left and right</h2>
      <p>Write <code>margin-left</code> and you will write it a second time for Arabic. CSS has words that follow the reading direction, and they work everywhere now:</p>
      <Code>{`
/* instead of left and right */
margin-inline-start: 8px;
padding-inline: 16px;
inset-inline-end: 0;
text-align: start;`}</Code>
      <p>After that, the only rules left for Arabic are small corrections: an arrow, a shadow, the pointed end of a ticket tag.</p>
      <h2>Some things must not flip</h2>
      <p>Back arrows flip. A play button doesn&apos;t. Neither do phone numbers, ticket codes, logos or the time. My ticket tag is marked left-to-right on purpose, because a worker compares it with a printed label and they have to look the same.</p>
      <h2>Mixed lists</h2>
      <p>In a list of customers, half the names are Arabic and half Latin. Force one direction and half of them look wrong. This one line lets each name choose:</p>
      <Code>{`.name { unicode-bidi: plaintext; }`}</Code>
      <h2>Type that fits both</h2>
      <p>Arabic letters sit lower and need more height. A line height that looks elegant in French cuts the dots off in Arabic. And never use letter-spacing on Arabic: the letters are joined, and spacing breaks the words.</p>
      <h2>Test it like a customer</h2>
      <p>Switch to Arabic with real, ugly data: a French name, a Chinese phone model, a price over ten thousand and a note that mixes all three. If that screen reads well, the rest will.</p>
    </Read>
  );
}
