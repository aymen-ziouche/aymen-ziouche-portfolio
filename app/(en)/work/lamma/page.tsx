import Read, { Shot } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/work/lamma";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path} aside={<div className="hero-c"><a className="btn" href="https://lamma.ziouche.dev">Play the demo</a></div>}>
      <p>At most events, the quiz is one person with a microphone and forty people looking at their phones. Lamma puts the phones to work. Guests scan a code, the game appears in their browser, and everything they tap shows up on one big screen.</p>
      <Shot src="/two/work/lamma.webp" alt="Lamma's home page, with a sample question on the big screen" />
      <h2>What I made</h2>
      <ul>
        <li>Five games: a quiz, closest guess, what the majority thinks, a rocket race by tapping, and drawing with a vote.</li>
        <li>Four screens that stay in step: the projector, every player&apos;s phone, the host&apos;s remote, and a studio to write an evening.</li>
        <li>Everything in French, English and darja, the Arabic people actually speak in Algeria. Each player picks their own language in the same game.</li>
        <li>The name, the look, the writing, the code and the servers.</li>
      </ul>
      <h2>The decisions that mattered</h2>
      <h3>Nothing to install</h3>
      <p>At a party you have about ten seconds of goodwill. An app store kills that. Lamma is a web page behind a five-digit code.</p>
      <h3>Phones lose their connection, so expect it</h3>
      <p>People lock their phone, walk outside, get a call. A player who comes back lands on the current question with their score intact. The game never waits for one phone.</p>
      <h3>Answers never reach the phone early</h3>
      <p>The right answer is only sent once the question closes, so opening the developer tools doesn&apos;t help. My load test fails if an answer ever leaks.</p>
      <h2>How I tested it</h2>
      <p>You can&apos;t borrow 300 friends on a Tuesday. I wrote a script that plays a whole evening with 300 simulated phones. They all answer inside the same second and a half, which is harsher than any real room, and some of them drop out and come back in the middle.</p>
      <p>Lamma runs on Cloudflare, with one small server object per room. I wrote about that in <a href="/blog/live-games-cloudflare-durable-objects">One object per room</a>.</p>
    </Read>
  );
}
