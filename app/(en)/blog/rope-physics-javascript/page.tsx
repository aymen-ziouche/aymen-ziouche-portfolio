import Read, { Code } from "@/components/Read";
import { metaOf } from "@/content/registry";

const path = "/blog/rope-physics-javascript";
export const metadata = metaOf(path);
export default function Page() {
  return (
    <Read path={path}>
      <p>On <a href="/">my home page</a> you press a word and a pulse runs down a cable to another word. The cable hangs. Push it with the mouse and it moves. Scroll, and it lags behind. There is no physics library in there. It is twenty points and some high school maths.</p>
      <h2>A rope is points that hate being apart</h2>
      <p>Take twenty points in a row. Each one remembers where it is and where it was a moment ago. The difference is its speed. Every frame, keep it moving and add a little gravity:</p>
      <Code>{`
for (const p of points) {
  const vx = (p.x - p.px) * 0.965; // a bit of friction
  const vy = (p.y - p.py) * 0.965;
  p.px = p.x;
  p.py = p.y;
  p.x += vx;
  p.y += vy + 0.42; // gravity
}`}</Code>
      <p>This is called Verlet integration. The nice part is that speed isn&apos;t stored anywhere. Move a point by hand and it gets the matching speed for free.</p>
      <h2>Holding it together</h2>
      <p>Now the points fall off the screen. So after moving them, look at each pair of neighbours. Too far apart? Pull both a little closer. Too close? Push.</p>
      <Code>{`
for (let i = 1; i < points.length; i++) {
  const a = points[i - 1], b = points[i];
  const dx = b.x - a.x, dy = b.y - a.y;
  const d = Math.hypot(dx, dy) || 1;
  const f = ((d - rest) / d) * 0.5;
  a.x += dx * f;  a.y += dy * f;
  b.x -= dx * f;  b.y -= dy * f;
}`}</Code>
      <p>Fixing one pair breaks the next one slightly, so run the loop several times. I use fourteen. Fewer looks like elastic, more looks like steel wire.</p>
      <p>Then put the first and last point back on the two things they are plugged into. I read those positions from the page on every frame, so the cable follows its plugs through any layout, on any screen.</p>
      <h2>Drawing it</h2>
      <p>Straight lines between twenty points look like a bicycle chain. Curves through the middle of each segment look like a cable. It is a single SVG path with a thick round stroke.</p>
      <p>The pulse is the same path drawn a second time, much thicker, with a dash pattern so that only a short piece shows. Moving the dash offset moves the bulge along the cable, whatever shape the cable has at that moment.</p>
      <h2>Being a good guest</h2>
      <p>An animation that never stops drains batteries. Mine stops in three cases: when the cable is off screen, when nothing has moved for forty frames, and when the visitor has asked their system for less motion. A resting cable costs nothing.</p>
      <p>One more detail that made it feel right: the result only appears when the pulse arrives. It is half a second, and it turns two separate animations into a cause and an effect.</p>
    </Read>
  );
}
