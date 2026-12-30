"use client";

/**
 * ContactDatum — Small architectural axonometric datum illustration.
 * Mirrors the Stitch Contact reference "FIG. CT-01 // AXONOMETRIC DATUM".
 * A restrained orthographic datum diagram with coordinate crosshair,
 * isometric plane and datum axis — decorative, no rounded geometry.
 */
export function ContactDatum() {
  return (
    <figure className="flex flex-col gap-4 border-t border-[var(--vasp-border)] pt-6">
      <div className="flex items-center justify-between">
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
          FIG. CT-01 // AXONOMETRIC DATUM
        </span>
        <span className="font-[Red_Hat_Mono,monospace] text-[12px] uppercase tracking-[1.3px] text-[var(--vasp-muted-grey)] tabular-nums">
          13.0827° N / 80.2707° E
        </span>
      </div>
      <svg
        viewBox="0 0 380 150"
        className="w-full h-auto border border-[var(--vasp-border)] bg-[var(--vasp-near-black)] p-2"
        aria-label="Minimal architectural axonometric datum diagram"
        role="img"
      >
        {/* Coordinate grid */}
        <line
          x1="190"
          y1="10"
          x2="190"
          y2="140"
          stroke="var(--vasp-graphite)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="20"
          y1="75"
          x2="360"
          y2="75"
          stroke="var(--vasp-graphite)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        {/* Isometric plane */}
        <polygon
          points="190,28 275,70 190,112 105,70"
          fill="none"
          stroke="var(--vasp-muted-grey)"
          strokeWidth="1"
        />
        <polygon
          points="190,44 245,70 190,96 135,70"
          fill="none"
          stroke="var(--vasp-white)"
          strokeWidth="1.25"
        />
        {/* Datum axis */}
        <line
          x1="105"
          y1="70"
          x2="275"
          y2="70"
          stroke="var(--vasp-silver)"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <circle cx="190" cy="70" r="3" fill="var(--vasp-white)" />
        <text
          x="20"
          y="25"
          fill="var(--vasp-muted-grey)"
          fontFamily="var(--font-label)"
          fontSize="9"
        >
          DATUM // CHENNAI
        </text>
        <text
          x="275"
          y="132"
          fill="var(--vasp-muted-grey)"
          fontFamily="var(--font-label)"
          fontSize="9"
        >
          AXIS 09
        </text>
      </svg>
    </figure>
  );
}
