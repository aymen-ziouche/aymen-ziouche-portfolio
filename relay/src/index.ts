// The portfolio's live service: visit statistics (stats.ts) and the "use your phone" relay.
// One room holds one page and one phone.
// Room messages are never stored or logged: a message comes in from one side and goes out to the other.
import { DurableObject } from "cloudflare:workers";
import { Stats, collect, readStats } from "./stats";
export { Stats };

export interface Env {
  ROOM: DurableObjectNamespace<Room>;
  STATS: DurableObjectNamespace<Stats>;
  ORIGINS: string;
  STATS_KEY: string;
}
const MAX_BYTES = 2048;
const MAX_PER_SECOND = 40;
const ROOM_LIFE = 45 * 60 * 1000;

export class Room extends DurableObject<Env> {
  private rate = new WeakMap<WebSocket, { at: number; n: number }>();

  async fetch(req: Request) {
    const role = new URL(req.url).searchParams.get("role") === "phone" ? "phone" : "screen";
    // a reload replaces the old connection of the same side
    for (const old of this.ctx.getWebSockets(role)) old.close(4000, "replaced");
    const pair = new WebSocketPair();
    this.ctx.acceptWebSocket(pair[1], [role]);
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + ROOM_LIFE);
    const other = this.other(pair[1]);
    if (other) {
      this.tell(other, true);
      this.tell(pair[1], true);
    }
    return new Response(null, { status: 101, webSocket: pair[0] });
  }

  private other(ws: WebSocket) {
    const side = this.ctx.getTags(ws)[0] === "phone" ? "screen" : "phone";
    return this.ctx.getWebSockets(side).find((w) => w.readyState === WebSocket.OPEN);
  }
  private tell(ws: WebSocket, on: boolean) {
    ws.send(JSON.stringify({ t: "peer", on }));
  }

  webSocketMessage(ws: WebSocket, msg: string | ArrayBuffer) {
    if (typeof msg !== "string" || msg.length > MAX_BYTES) return ws.close(1009, "too big");
    const now = Date.now();
    const r = this.rate.get(ws);
    const cur = r && now - r.at < 1000 ? { at: r.at, n: r.n + 1 } : { at: now, n: 1 };
    this.rate.set(ws, cur);
    if (cur.n > MAX_PER_SECOND) return;
    this.other(ws)?.send(msg);
  }
  webSocketClose(ws: WebSocket, code: number) {
    const other = this.other(ws);
    if (other && code !== 4000) this.tell(other, false);
  }
  async alarm() {
    for (const ws of this.ctx.getWebSockets()) ws.close(1000, "done");
    await this.ctx.storage.deleteAll();
  }
}

export default {
  async fetch(req: Request, env: Env) {
    const { pathname } = new URL(req.url);
    const origin = req.headers.get("Origin") ?? "";
    const ours = env.ORIGINS === "*" || env.ORIGINS.split(",").includes(origin);
    const cors = { "access-control-allow-origin": origin, "access-control-allow-headers": "authorization", vary: "Origin" };
    const withCors = (r: Response) => {
      const out = new Response(r.body, r);
      for (const [k, v] of Object.entries(cors)) out.headers.set(k, v);
      return out;
    };
    const room = pathname.match(/^\/r\/([a-z0-9]{9})$/);
    if (!room && pathname !== "/e" && pathname !== "/stats") return new Response("not found", { status: 404 });
    if (!ours) return new Response("forbidden", { status: 403 });
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (pathname === "/e") return req.method === "POST" ? withCors(await collect(req, env)) : new Response(null, { status: 405 });
    if (pathname === "/stats") return withCors(await readStats(req, env));
    if (req.headers.get("Upgrade") !== "websocket") return new Response("websocket only", { status: 426 });
    return env.ROOM.get(env.ROOM.idFromName(room![1])).fetch(req);
  },
};
