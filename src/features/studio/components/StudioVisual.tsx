/**
 * StudioVisual — SVG illustrations for the Studio page.
 *
 * Contains the standalone architectural visualisations used across Studio
 * sections:
 *   - SectionDrawingSVG   : disciplinary matrix section drawing (Practice Areas)
 *   - DatumOverlaySVG     : toggleable datum-line overlay (Our Distinction)
 *   - PortraitPlaceholder : reserved founder portrait frame (Founder)
 *
 * Each SVG uses the VASP monochrome drafting vocabulary — thin 1px strokes,
 * dashed datum lines, Red Hat Mono annotations — and scales responsively.
 */

export interface SectionDrawingProps {
  className?: string;
}

/**
 * SectionDrawingSVG — Architectural section diagram showing the four
 * practice areas as layered planes within a section cut.
 */
export function SectionDrawingSVG({ className }: SectionDrawingProps) {
  return (
    <svg
      viewBox="0 0 320 340"
      className={`w-full h-auto border border-[var(--vasp-border-outline)] bg-[var(--vasp-white)] p-[8px] ${className ?? ""}`}
      aria-label="Architectural section and capabilities diagram"
      role="img"
    >
      <rect
        x={20}
        y={20}
        width={280}
        height={300}
        fill="none"
        stroke="#858585"
        strokeWidth={1}
        strokeDasharray="3 3"
      />
      <line x1={20} y1={170} x2={300} y2={170} stroke="#000000" strokeWidth={1} />
      <line x1={160} y1={20} x2={160} y2={320} stroke="#000000" strokeWidth={1} />
      <rect
        x={55}
        y={65}
        width={210}
        height={105}
        fill="none"
        stroke="#000000"
        strokeWidth={1.5}
      />
      <rect x={95} y={170} width={130} height={95} fill="#000000" />
      <rect x={125} y={190} width={70} height={55} fill="#FFFFFF" />
      <text
        x={30}
        y={42}
        fill="#303030"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        01 ARCHITECTURE
      </text>
      <text
        x={172}
        y={42}
        fill="#303030"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        02 SPATIAL DESIGN
      </text>
      <text
        x={30}
        y={302}
        fill="#303030"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        03 CONCEPTUAL
      </text>
      <text
        x={172}
        y={302}
        fill="#303030"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        04 RESEARCH
      </text>
    </svg>
  );
}

export interface DatumOverlayProps {
  isVisible: boolean;
  className?: string;
}

/**
 * DatumOverlaySVG — Toggleable datum-line reveal over the material plate.
 * Crosshair lines with a framing rectangle and circle annotation.
 */
export function DatumOverlaySVG({ isVisible, className }: DatumOverlayProps) {
  return (
    <svg
      viewBox="0 0 420 360"
      className={`w-full h-full transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? "opacity-100" : "opacity-0"
      } pointer-events-none ${className ?? ""}`}
      aria-hidden="true"
    >
      <line
        x1={20}
        y1={180}
        x2={400}
        y2={180}
        stroke="#FFFFFF"
        strokeWidth={1}
        strokeDasharray="6 4"
      />
      <line
        x1={210}
        y1={20}
        x2={210}
        y2={340}
        stroke="#FFFFFF"
        strokeWidth={1}
        strokeDasharray="6 4"
      />
      <rect
        x={85}
        y={75}
        width={250}
        height={210}
        fill="none"
        stroke="#C0C0C0"
        strokeWidth={1.5}
      />
      <circle cx={210} cy={180} r={36} fill="none" stroke="#FFFFFF" strokeWidth={1} />
      <text
        x={95}
        y={96}
        fill="#FFFFFF"
        fontFamily="Red Hat Mono, monospace"
        fontSize={10}
      >
        MATERIAL &amp; TIME // DATUM
      </text>
    </svg>
  );
}

export interface PortraitPlaceholderProps {
  className?: string;
}

/**
 * PortraitPlaceholder — Reserved architectural frame for the founder
 * portrait. Dashed crosshair datum lines with a massing triangle.
 */
export function PortraitPlaceholder({ className }: PortraitPlaceholderProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={`w-48 h-48 ${className ?? ""}`}
      aria-label="Architectural portrait placeholder frame for Vishnu Varshith"
      role="img"
    >
      <rect
        x={12}
        y={12}
        width={216}
        height={216}
        fill="none"
        stroke="#000000"
        strokeWidth={1.5}
      />
      <line
        x1={12}
        y1={120}
        x2={228}
        y2={120}
        stroke="#858585"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <line
        x1={120}
        y1={12}
        x2={120}
        y2={228}
        stroke="#858585"
        strokeWidth={1}
        strokeDasharray="4 4"
      />
      <polygon
        points="65,68 120,174 175,68"
        fill="none"
        stroke="#000000"
        strokeWidth={2}
      />
      <rect
        x={90}
        y={90}
        width={60}
        height={60}
        fill="none"
        stroke="#303030"
        strokeWidth={1}
      />
    </svg>
  );
}
