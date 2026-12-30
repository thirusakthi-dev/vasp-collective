/**
 * StudioVisual — SVG illustrations for the Studio page.
 *
 * Architectural visualisations:
 *   - SectionDrawingSVG   : disciplinary matrix section drawing
 *   - DatumOverlaySVG     : toggleable datum-line overlay
 *   - PortraitPlaceholder : reserved founder portrait frame
 */

export interface SectionDrawingProps {
  className?: string;
}

export function SectionDrawingSVG({ className }: SectionDrawingProps) {
  return (
    <svg
      viewBox="0 0 320 340"
      className={`w-full h-auto bg-[#FAFAF9] p-[8px] ${className ?? ''}`}
      aria-label="Architectural section and capabilities diagram"
      role="img"
    >
      {/* Outer drafting frame */}
      <rect
        x={20}
        y={20}
        width={280}
        height={300}
        fill="none"
        stroke="#D6D3D1"
        strokeWidth={1}
        strokeDasharray="3 3"
      />

      {/* Coordinate axes */}
      <line
        x1={20}
        y1={170}
        x2={300}
        y2={170}
        stroke="#A8A29E"
        strokeWidth={1}
      />
      <line
        x1={160}
        y1={20}
        x2={160}
        y2={320}
        stroke="#A8A29E"
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      {/* Architecture — Blue */}
      <rect
        x={55}
        y={65}
        width={210}
        height={105}
        fill="#3B82F6"
        fillOpacity={0.1}
        stroke="#3B82F6"
        strokeWidth={1.5}
      />
      <line
        x1={55}
        y1={65}
        x2={265}
        y2={170}
        stroke="#3B82F6"
        strokeWidth={1}
        strokeOpacity={0.6}
      />

      {/* Spatial Design — Violet */}
      <rect
        x={95}
        y={170}
        width={130}
        height={95}
        fill="#8B5CF6"
        fillOpacity={0.2}
        stroke="#8B5CF6"
        strokeWidth={1.5}
      />

      {/* Conceptual — Amber */}
      <rect
        x={125}
        y={190}
        width={70}
        height={55}
        fill="#D97706"
        fillOpacity={0.22}
        stroke="#D97706"
        strokeWidth={1.5}
      />

      {/* Research — Rose */}
      <circle
        cx={160}
        cy={170}
        r={9}
        fill="#DB2777"
        stroke="#FFFFFF"
        strokeWidth={2}
      />

      {/* Datum markers */}
      <line
        x1={160}
        y1={35}
        x2={160}
        y2={55}
        stroke="#3B82F6"
        strokeWidth={2}
      />
      <line
        x1={160}
        y1={275}
        x2={160}
        y2={305}
        stroke="#DB2777"
        strokeWidth={2}
      />

      {/* Labels */}
      <text
        x={30}
        y={42}
        fill="#3B82F6"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        01 ARCHITECTURE
      </text>

      <text
        x={172}
        y={42}
        fill="#8B5CF6"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        02 SPATIAL
      </text>

      <text
        x={30}
        y={302}
        fill="#D97706"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        03 CONCEPTUAL
      </text>

      <text
        x={172}
        y={302}
        fill="#DB2777"
        fontFamily="Red Hat Mono, monospace"
        fontSize={9}
      >
        04 RESEARCH
      </text>

      {/* Small coordinate markers */}
      <circle cx={20} cy={20} r={2} fill="#3B82F6" />
      <circle cx={300} cy={20} r={2} fill="#8B5CF6" />
      <circle cx={20} cy={320} r={2} fill="#D97706" />
      <circle cx={300} cy={320} r={2} fill="#DB2777" />
    </svg>
  );
}

export interface DatumOverlayProps {
  isVisible: boolean;
  className?: string;
}

export function DatumOverlaySVG({ isVisible, className }: DatumOverlayProps) {
  return (
    <svg
      viewBox="0 0 420 360"
      className={`w-full h-full transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isVisible ? 'opacity-100' : 'opacity-0'
      } pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
    >
      {/* Horizontal datum */}
      <line
        x1={20}
        y1={180}
        x2={400}
        y2={180}
        stroke="#3B82F6"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />

      {/* Vertical datum */}
      <line
        x1={210}
        y1={20}
        x2={210}
        y2={340}
        stroke="#8B5CF6"
        strokeWidth={1.5}
        strokeDasharray="6 4"
      />

      {/* Main frame */}
      <rect
        x={85}
        y={75}
        width={250}
        height={210}
        fill="none"
        stroke="#F59E0B"
        strokeWidth={1.5}
      />

      {/* Central datum */}
      <circle
        cx={210}
        cy={180}
        r={36}
        fill="none"
        stroke="#DB2777"
        strokeWidth={1.5}
      />

      <circle cx={210} cy={180} r={4} fill="#DB2777" />

      <text
        x={95}
        y={96}
        fill="#F59E0B"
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

export function PortraitPlaceholder({ className }: PortraitPlaceholderProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={`w-48 h-48 ${className ?? ''}`}
      aria-label="Architectural portrait placeholder frame for Vishnu Varshith"
      role="img"
    >
      {/* Outer frame */}
      <rect
        x={12}
        y={12}
        width={216}
        height={216}
        fill="none"
        stroke="#3B82F6"
        strokeWidth={1.5}
      />

      {/* Datum lines */}
      <line
        x1={12}
        y1={120}
        x2={228}
        y2={120}
        stroke="#8B5CF6"
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      <line
        x1={120}
        y1={12}
        x2={120}
        y2={228}
        stroke="#D97706"
        strokeWidth={1}
        strokeDasharray="4 4"
      />

      {/* Massing triangle */}
      <polygon
        points="65,68 120,174 175,68"
        fill="#DB2777"
        fillOpacity={0.08}
        stroke="#DB2777"
        strokeWidth={2}
      />

      {/* Central geometry */}
      <rect
        x={90}
        y={90}
        width={60}
        height={60}
        fill="#3B82F6"
        fillOpacity={0.08}
        stroke="#3B82F6"
        strokeWidth={1.5}
      />

      {/* Center marker */}
      <circle cx={120} cy={120} r={3} fill="#D97706" />
    </svg>
  );
}
