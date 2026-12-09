// A simplified outline of Sri Lanka and the places round tours pass through,
// projected onto a 240 x 410 grid (1 unit = 0.01 degrees) for the route maps.

const project = ([lat, lon]: readonly [number, number]) => [(lon - 79.6) * 100, (9.9 - lat) * 100] as const;

// [latitude, longitude], clockwise from Point Pedro in the far north.
const coast = [
  [9.83, 80.23], [9.6, 80.5], [9.27, 80.82], [8.95, 81.0], [8.57, 81.23], [8.3, 81.4], [7.98, 81.58],
  [7.73, 81.7], [7.3, 81.85], [6.87, 81.83], [6.55, 81.7], [6.37, 81.52], [6.2, 81.27], [6.12, 81.12],
  [6.02, 80.8], [5.92, 80.59], [5.95, 80.42], [6.03, 80.22], [6.22, 80.05], [6.42, 79.99], [6.58, 79.96],
  [6.93, 79.85], [7.21, 79.83], [7.57, 79.79], [8.03, 79.82], [8.25, 79.77], [8.6, 79.92], [8.95, 79.93],
  [9.2, 80.05], [9.45, 80.08], [9.62, 79.97], [9.77, 80.02], [9.82, 80.12],
] as const;

export const places = {
  Negombo: [7.21, 79.84],
  Colombo: [6.93, 79.85],
  Sigiriya: [7.957, 80.76],
  Dambulla: [7.86, 80.65],
  Polonnaruwa: [7.94, 81.0],
  Kandy: [7.29, 80.63],
  Pinnawala: [7.3, 80.39],
  "Nuwara Eliya": [6.97, 80.78],
  Ella: [6.87, 81.05],
  Galle: [6.03, 80.22],
} as const;

export type Place = keyof typeof places;

// Which side of its dot each name sits on, so close neighbours don't collide.
export const labelSide: Record<Place, "left" | "right" | "above" | "below"> = {
  Negombo: "below",
  Colombo: "right",
  Sigiriya: "above",
  Dambulla: "left",
  Polonnaruwa: "right",
  Kandy: "left",
  Pinnawala: "left",
  "Nuwara Eliya": "left",
  Ella: "right",
  Galle: "right",
};

export const point = (place: Place) => project(places[place]);

// A closed, softly curved outline: each corner is rounded off by curving through midpoints.
const pts = coast.map(project);
const mid = (a: readonly number[], b: readonly number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
const f = (n: number) => n.toFixed(1);
export const islandPath =
  `M${mid(pts.at(-1)!, pts[0]).map(f).join(" ")}` +
  pts.map((p, i) => ` Q${f(p[0])} ${f(p[1])} ${mid(p, pts[(i + 1) % pts.length]).map(f).join(" ")}`).join("") +
  "Z";

// The route between stops, as gentle curves rather than straight lines.
export function routePath(stops: Place[]) {
  const p = stops.map(point);
  if (p.length < 2) return "";
  let d = `M${f(p[0][0])} ${f(p[0][1])}`;
  for (let i = 1; i < p.length; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    // Bow each leg slightly to one side so the line reads as a journey.
    const cx = (x0 + x1) / 2 + (y1 - y0) * 0.18;
    const cy = (y0 + y1) / 2 - (x1 - x0) * 0.18;
    d += ` Q${f(cx)} ${f(cy)} ${f(x1)} ${f(y1)}`;
  }
  return d;
}
