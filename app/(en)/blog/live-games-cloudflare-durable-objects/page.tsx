import Read, { Code } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/blog/live-games-cloudflare-durable-objects";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p><a href="/work/lamma">Lamma</a> is a live quiz for a room. One projector, a host with a remote, and everybody&apos;s phone as a controller. All of them must agree on which question is open, right now, with no one installing anything.</p>
      <p>I expected that to mean a server, Redis and a pub/sub channel. It ended up as one class of about 540 lines.</p>
      <h2>The idea: one room, one object</h2>
      <p>A Durable Object is a small server that exists once in the world under a given name. Ask for the room <code>48213</code> from any phone and you reach the same object, with the same memory. So the room <em>is</em> the server. There is no shared state to synchronise, because only one thing holds it.</p>
      <Code>{`
export class Room extends DurableObject<Env> {
  private players = new Map<string, Player>();

  async fetch() {
    const [client, server] = Object.values(new WebSocketPair());
    this.ctx.acceptWebSocket(server);
    return new Response(null, { status: 101, webSocket: client });
  }
}`}</Code>
      <h2>Let it sleep</h2>
      <p>An evening has long quiet moments: people eat, the host talks. With <code>acceptWebSocket</code>, the object can be removed from memory while the sockets stay connected. When a message arrives it wakes up, and the constructor has to rebuild what it knew.</p>
      <p>Two things make that painless. Each socket carries a small note about who it belongs to, with <code>serializeAttachment</code>. And every player is written to storage when something important changes, not on a timer.</p>
      <Code>{`
constructor(ctx, env) {
  super(ctx, env);
  ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair("ping", "pong"));
  for (const ws of ctx.getWebSockets())
    this.socks.set(ws, ws.deserializeAttachment());
  ctx.blockConcurrencyWhile(async () => {
    for (const p of (await ctx.storage.list({ prefix: "p:" })).values())
      this.players.set(p.id, p);
  });
}`}</Code>
      <p>The auto response line matters more than it looks. Phones ping to check the line is alive. Without it, three hundred pings would keep waking the object for nothing.</p>
      <h2>Don&apos;t tell everyone everything</h2>
      <p>When three hundred people answer, the naive version sends three hundred updates to three hundred phones. That is ninety thousand messages in about a second.</p>
      <p>Almost nobody needs them. Only the projector shows &ldquo;212 answered&rdquo;, and it can be a quarter of a second late. So counts are grouped, and go only to the big screens:</p>
      <Code>{`
private poke() {
  this.timer ??= setTimeout(() => {
    this.timer = null;
    this.toBig({ t: "n", answered: this.answered() });
  }, 250);
}`}</Code>
      <p>The <code>??=</code> is the whole trick. The first answer starts the timer, the next two hundred find it already running.</p>
      <h2>A phone that comes back is the same player</h2>
      <p>Phones lock. People walk out to take a call. Each phone makes up a random id the first time and keeps it, so when it reconnects it says hello with the same id, and the room sends it the current question and its score. There is no separate &ldquo;reconnect&rdquo; code. Joining and coming back are the same path, so the rare case is tested every time somebody joins.</p>
      <h2>Never send the answer early</h2>
      <p>Anyone can open developer tools. The view sent to a phone is built for that phone, at that moment, and the correct answer simply isn&apos;t in it until the question closes.</p>
      <h2>Testing with 300 people I don&apos;t have</h2>
      <p>A script plays a whole evening. It opens 300 sockets, gives each one a name, and makes them all answer within a second and a half. Some hang up in the middle and return. It measures the delay and fails loudly if a correct answer ever shows up early.</p>
      <p>That script is the most useful file in the project. I run it against the live server before an event, and then I don&apos;t touch the server again until the event is over, because a deploy drops every connection for a moment.</p>
      <h2>When I wouldn&apos;t do this</h2>
      <p>One object is one thread, in one place. For a room that is perfect. For a public stream with fifty thousand viewers, you would have to split people across many objects and pass messages between them, and the simplicity is gone. Know which of the two you are building.</p>
      <p>You can try the result at <a href="https://lamma.ziouche.dev">lamma.ziouche.dev</a>. The demo runs against robots, so you don&apos;t need friends.</p>
    </Read>
  );
}
