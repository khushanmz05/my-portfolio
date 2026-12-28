import { journeyMap as map } from "@/data/journey-map";

type PinProps = { id: string; flag: string; at: readonly [number, number]; radius: number };

function FlagPin({ id, flag, at: [x, y], radius }: PinProps) {
  return (
    <>
      <clipPath id={`pin-${id}`}>
        <circle cx={x} cy={y} r={radius} />
      </clipPath>
      <image
        href={flag}
        x={x - radius * 1.4}
        y={y - radius * 1.05}
        width={radius * 2.8}
        height={radius * 2.1}
        clipPath={`url(#pin-${id})`}
      />
      <circle cx={x} cy={y} r={radius} fill="none" strokeWidth="4" className="stroke-ink" />
    </>
  );
}

/**
 * Where I have lived, drawn as one trip. The two African stops are too close
 * together to tell apart at this scale, so a lens enlarges them. Everything is
 * drawn by CSS, so the finished map shows without JavaScript or motion.
 */
export default function JourneyMap() {
  const { lens, points, size } = map;
  const [bx, by] = points.barcelona;

  return (
    <svg
      role="img"
      aria-label="Map of where I have lived: Mozambique, then Malawi, back to Mozambique, then Barcelona in Spain."
      data-journey
      viewBox={`0 0 ${size.width} ${size.height}`}
      className="h-auto w-full font-bold"
    >
      <path d={map.land} className="fill-card" />
      <path d={map.spain} className="fill-line" />
      <path d={map.mozambique} className="fill-fill" />
      <path d={map.malawi} className="fill-fill" />

      {/* The beam joins the lens to the patch of map it enlarges. */}
      <path d="M221.7 407.6 436.5 530.4v21.2L221.7 652.4Z" className="fill-fill" opacity="0.22" />
      <circle cx="431" cy="541" r="13" fill="none" strokeWidth="3" className="stroke-ink" />

      <g className="lens">
        <clipPath id="lens">
          <circle cx={lens.x} cy={lens.y} r={lens.r} />
        </clipPath>
        <circle cx={lens.x} cy={lens.y} r={lens.r} className="fill-fill" />
        <circle cx={lens.x} cy={lens.y} r={lens.r} className="fill-on-fill/25" />
        <g clipPath="url(#lens)" strokeWidth="2" className="stroke-on-fill/40">
          <path d={map.lensMozambique} className="fill-fill" />
          <path d={map.lensMalawi} className="fill-ink/70" />
        </g>
        <FlagPin id="mz" flag="/flags/mz.svg" at={points.lensMozambique} radius={25} />
        <FlagPin id="mw" flag="/flags/mw.svg" at={points.lensMalawi} radius={25} />
        <g fontSize="22" textAnchor="middle" className="fill-on-fill">
          <text x="124" y="601">Mozambique</text>
          <text x="208" y="482">Malawi</text>
        </g>
      </g>

      <g fill="none" strokeWidth="4">
        <path pathLength="1" d="M121 515Q142 477 175 500" className="route stroke-on-fill [--wait:0.6s]" />
        <path pathLength="1" d="M190 548Q172 588 135 562" className="route stroke-on-fill [--wait:1.1s]" />
        <path
          pathLength="1"
          d={`M431 528C452 330 330 190 ${bx} ${by}`}
          className="route stroke-ink [--time:0.9s] [--wait:1.6s]"
        />
      </g>

      <g className="lens [--wait:2.4s]">
        <circle cx={bx} cy={by} r="7" className="fill-ink" />
        <path d={`M${bx - 12} ${by - 34}h24l-12 34Z`} className="fill-ink" />
        <FlagPin id="es" flag="/flags/es.svg" at={[bx, by - 54]} radius={27} />
        <text x={bx + 40} y={by - 46} fontSize="24" className="fill-ink">
          Barcelona
        </text>
      </g>
    </svg>
  );
}
