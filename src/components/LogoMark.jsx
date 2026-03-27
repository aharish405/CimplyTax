/**
 * LogoMark — SVG recreation of the CT bracket logo.
 * Works on both light (navbar) and dark (footer/hero) backgrounds.
 *
 * Props:
 *   variant: 'dark' (white lines for dark bg) | 'light' (navy lines for white bg)
 *   size: icon size in px (default 38)
 */
export default function LogoMark({ variant = 'light', size = 38 }) {
  const fg = variant === 'dark' ? '#ffffff' : '#0b1628'
  const sw = 1.7  // stroke-width

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CimplyTax logo mark"
    >
      {/* ── White/Navy frame lines ── */}
      {/* Left vertical — full */}
      <line x1="6"  y1="7"  x2="6"  y2="35" stroke={fg}      strokeWidth={sw} strokeLinecap="square" />
      {/* Top horizontal — stops before orange corner */}
      <line x1="6"  y1="7"  x2="28" y2="7"  stroke={fg}      strokeWidth={sw} strokeLinecap="square" />
      {/* Right vertical — starts after orange corner */}
      <line x1="34" y1="14" x2="34" y2="35" stroke={fg}      strokeWidth={sw} strokeLinecap="square" />
      {/* Bottom horizontal — full */}
      <line x1="6"  y1="35" x2="34" y2="35" stroke={fg}      strokeWidth={sw} strokeLinecap="square" />

      {/* ── Orange corner accent (top-right) ── */}
      <polyline
        points="28,7 34,7 34,14"
        stroke="#f97316"
        strokeWidth={sw}
        strokeLinecap="square"
        strokeLinejoin="miter"
        fill="none"
      />

      {/* ── CT lettermark ── */}
      <text
        x="9"
        y="31"
        fontFamily="'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="-0.6"
        fill={fg}
      >
        CT
      </text>
    </svg>
  )
}
