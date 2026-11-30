// The page is a day in Annaba. Each section owns an hour; scrolling between two
// sections moves the clock (and the sky) smoothly between their hours.
const anchors: [string, number][] = [
  ["top", 7],
  ["work", 13],
  ["teams", 18],
  ["businesses", 20],
  ["contact", 23],
];

/** Current hour of the page's day, 7.0 to 23.0, from the scroll position. */
export function pageHour(): number {
  const probe = window.scrollY + window.innerHeight * 0.45;
  const pts = anchors
    .map(([id, h]) => {
      const el = document.getElementById(id);
      return el ? ([id === "top" ? 0 : el.offsetTop, h] as [number, number]) : null;
    })
    .filter((x): x is [number, number] => !!x);
  // the last anchor is reached when the page bottom is
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
  if (atEnd) return pts[pts.length - 1][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [y0, h0] = pts[i];
    const [y1, h1] = pts[i + 1];
    if (probe < y1) return h0 + ((h1 - h0) * Math.max(0, probe - y0)) / (y1 - y0);
  }
  return pts[pts.length - 1][1];
}

export const fmtHour = (h: number) => {
  const m = Math.round((h * 60) / 5) * 5;
  return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
};
