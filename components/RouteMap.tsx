import { islandPath, labelSide, point, routePath, type Place } from "@/lib/sri-lanka";

// A small map of the island with the tour's route drawn across it.
// Inside a <Reveal>, the line draws itself and the stops pop in one after another.
export function RouteMap({
  stops,
  label,
  names = {},
  showNames = true,
  className = "",
}: {
  stops: Place[];
  names?: Partial<Record<Place, string>>;
  label: string;
  showNames?: boolean;
  className?: string;
}) {
  const route = routePath(stops);
  return (
    <svg viewBox="-12 -12 264 434" role="img" aria-label={label} className={`route-map ${className}`}>
      <path d={islandPath} className="fill-leaf-700/55 stroke-leaf-200/50" strokeWidth="1.5" />
      {route && (
        <path
          d={route}
          pathLength={1}
          className="route-line fill-none stroke-turmeric"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {stops.map((stop, i) => {
        const [x, y] = point(stop);
        const side = labelSide[stop];
        const tx = side === "left" ? x - 11 : side === "right" ? x + 11 : x;
        const ty = side === "above" ? y - 13 : side === "below" ? y + 24 : y + 5;
        return (
          <g key={stop} className="route-stop" style={{ "--i": i } as React.CSSProperties}>
            {stops.length === 1 && <circle cx={x} cy={y} r="9" className="route-pulse fill-turmeric/60" />}
            <circle cx={x} cy={y} r="6" className="fill-turmeric stroke-leaf-950" strokeWidth="2.5" />
            {showNames && (
            <text
              x={tx}
              y={ty}
              textAnchor={side === "left" ? "end" : side === "right" ? "start" : side === "below" ? "start" : "middle"}
              className="fill-white text-[15px] font-semibold"
              style={{ paintOrder: "stroke", stroke: "var(--color-leaf-950)", strokeWidth: 4 }}
            >
              {names[stop] ?? stop}
            </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
