import type { CSSProperties } from "react";

/** Animation delay, in ms, as the custom property the stylesheet reads. */
const at = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const box = {
  width: 124,
  height: 44,
  rx: 2,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  pathLength: 1,
} as const;

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  pathLength: 1,
  markerEnd: "url(#sketch-arrow)",
} as const;

/**
 * The request cycle, drawn once on load. This is the site's only motion:
 * the diagram assembles in the order the data actually moves.
 */
export function SystemSketch({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 352 304"
      className={`sketch text-brand dark:text-muted ${className ?? ""}`}
      role="img"
      aria-labelledby="sketch-title sketch-desc"
    >
      <title id="sketch-title">A request cycle</title>
      <desc id="sketch-desc">
        A web app calls an API over HTTP. The API publishes to a queue. A worker
        consumes each message exactly once and writes to the ledger, which the
        web app reads back.
      </desc>

      <defs>
        <marker
          id="sketch-arrow"
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0.5 1.5 L7 4 L0.5 6.5 Z" fill="currentColor" />
        </marker>
      </defs>

      <g
        className="fill-foreground font-sans"
        fontSize="11.5"
        textAnchor="middle"
        dominantBaseline="middle"
      >
        <rect {...box} x={6} y={12} data-draw style={at(0)} />
        <text x={68} y={34} data-ink style={at(140)}>
          web app
        </text>

        <rect {...box} x={212} y={12} data-draw style={at(220)} />
        <text x={274} y={34} data-ink style={at(360)}>
          api
        </text>

        <rect {...box} x={212} y={128} data-draw style={at(440)} />
        <text x={274} y={150} data-ink style={at(580)}>
          queue
        </text>

        <rect {...box} x={212} y={244} data-draw style={at(660)} />
        <text x={274} y={266} data-ink style={at(800)}>
          worker
        </text>

        <rect {...box} x={6} y={244} data-draw style={at(880)} />
        <text x={68} y={266} data-ink style={at(1020)}>
          ledger
        </text>
      </g>

      <g>
        <path {...stroke} d="M130 34 H204" data-draw style={at(160)} />
        <path {...stroke} d="M274 56 V120" data-draw style={at(380)} />
        <path {...stroke} d="M274 172 V236" data-draw style={at(600)} />
        <path {...stroke} d="M208 266 H134" data-draw style={at(820)} />
        {/* The read path fades rather than draws: the CSS dash rule that powers
            the draw-on would overwrite its dashes. */}
        <path
          {...stroke}
          d="M68 240 V62"
          strokeDasharray="3 3"
          data-ink
          style={at(1040)}
        />
      </g>

      <g className="fill-muted font-sans" fontSize="9.5">
        <text x={167} y={26} textAnchor="middle" data-ink style={at(280)}>
          http
        </text>
        <text x={266} y={91} textAnchor="end" data-ink style={at(500)}>
          publish
        </text>
        <text x={266} y={207} textAnchor="end" data-ink style={at(720)}>
          consume exactly once
        </text>
        <text x={171} y={258} textAnchor="middle" data-ink style={at(940)}>
          write
        </text>
        <text x={60} y={151} textAnchor="end" data-ink style={at(1160)}>
          read
        </text>
      </g>
    </svg>
  );
}
