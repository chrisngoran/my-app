import type { StageId } from "@/lib/process-stages";

/** Simple line icons for the four processing stages, drawn in currentColor. */
export function StageIcon({ id, className = "" }: { id: StageId; className?: string }) {
  const common = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.25,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
    "aria-hidden": true,
  };

  switch (id) {
    // A branch with ripe cherries.
    case "harvesting":
      return (
        <svg {...common}>
          <path d="M6 10c10 2 20 8 26 18" />
          <path d="M16 12c-2 4-1 7 2 9" />
          <path d="M26 18c3-2 7-2 10 0" />
          <circle cx="20" cy="27" r="4" fill="var(--cherry)" stroke="none" />
          <circle cx="28" cy="33" r="4" fill="var(--cherry)" stroke="none" />
          <circle cx="34" cy="40" r="4" fill="var(--cherry)" stroke="none" />
        </svg>
      );
    // A tank of water with a bean.
    case "wet-mill":
      return (
        <svg {...common}>
          <path d="M8 16v22a4 4 0 0 0 4 4h24a4 4 0 0 0 4-4V16" />
          <path d="M8 24c4 3 8 3 12 0s8-3 12 0 8 3 8 0" />
          <ellipse cx="24" cy="34" rx="5" ry="3.5" />
          <path d="M24 30.5c-1 2.5-1 4.5 0 7" />
          <path d="M18 6c0 3-3 4-3 7a3 3 0 0 0 6 0c0-3-3-4-3-7Z" />
        </svg>
      );
    // A hopper over a machine.
    case "dry-mill":
      return (
        <svg {...common}>
          <path d="M12 6h24l-7 12H19Z" />
          <rect x="10" y="18" width="28" height="14" rx="2" />
          <circle cx="24" cy="25" r="3.5" />
          <path d="M14 32v8M34 32v8M10 40h28" />
        </svg>
      );
    // Hands picking beans from a table.
    case "sorting":
      return (
        <svg {...common}>
          <path d="M4 30h40" />
          <ellipse cx="13" cy="25" rx="3.5" ry="2.5" />
          <ellipse cx="22" cy="25" rx="3.5" ry="2.5" />
          <ellipse cx="31" cy="25" rx="3.5" ry="2.5" fill="currentColor" />
          <path d="M31 19V8M27 11l4-4 4 4" />
          <path d="M10 30v10M38 30v10" />
        </svg>
      );
  }
}

/**
 * The wet mill as a row of five steps, for the stage that has no photograph
 * yet: cherries in, through the pulper, tank, washing channel and drying
 * table, to parchment coffee out.
 */
export function WetMillDiagram({ labels }: { labels: string[] }) {
  return (
    <figure className="rounded-lg border border-border bg-surface p-5">
      <svg viewBox="0 0 520 170" role="img" aria-labelledby="wetmill-title" className="h-auto w-full">
        <title id="wetmill-title">{labels.join(" → ")}</title>
        <g fill="none" stroke="var(--brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Floating tank */}
          <path d="M14 40v44a6 6 0 0 0 6 6h56a6 6 0 0 0 6-6V40" />
          <path d="M14 56c8 5 16 5 24 0s16-5 24 0 12 5 20 0" stroke="var(--accent)" />
          <circle cx="36" cy="78" r="5" fill="var(--cherry)" stroke="none" />
          <circle cx="56" cy="80" r="5" fill="var(--cherry)" stroke="none" />
          <circle cx="62" cy="50" r="5" fill="var(--sand)" stroke="none" />
          {/* Pulper */}
          <path d="M116 30h44l-10 18h-24Z" />
          <rect x="112" y="48" width="52" height="34" rx="4" />
          <circle cx="138" cy="65" r="9" />
          {/* Fermentation tank */}
          <rect x="196" y="42" width="66" height="48" rx="4" />
          <path d="M196 58h66" stroke="var(--accent)" />
          {[210, 224, 238, 250].map((x) => (
            <ellipse key={x} cx={x} cy="74" rx="5" ry="3.5" fill="var(--sand)" stroke="none" />
          ))}
          {/* Washing channel */}
          <path d="M294 50l70 30" />
          <path d="M294 64l70 30" />
          <path d="M300 58c8 4 14 4 22 8s14 6 22 10" stroke="var(--accent)" />
          {/* Drying table */}
          <path d="M396 60h110" />
          <path d="M402 60v34M500 60v34" />
          <path d="M400 54c16-4 32 4 48 0s32-4 54 0" stroke="var(--warm)" />
          {/* Arrows between steps */}
          {[90, 172, 270, 372].map((x) => (
            <path key={x} d={`M${x} 66h14m-5-5 5 5-5 5`} stroke="var(--muted)" />
          ))}
        </g>
        <g fill="var(--foreground)" fontSize="14" textAnchor="middle" fontFamily="ui-sans-serif, system-ui, sans-serif">
          <text x="48" y="122">{labels[0]}</text>
          <text x="138" y="122">{labels[1]}</text>
          <text x="229" y="122">{labels[2]}</text>
          <text x="329" y="122">{labels[3]}</text>
          <text x="451" y="122">{labels[4]}</text>
        </g>
      </svg>
    </figure>
  );
}
