/**
 * The church's own seal, redrawn as clean vector: a cross set into a stone,
 * ringed by the three phrases they put on every flyer — KNOW CHRIST ·
 * PREACH CHRIST · GLORIFY CHRIST. Same concept and colours as the mark on
 * their Facebook graphics, just sharp at any size.
 *
 * `uid` must differ between copies on one page: two SVGs sharing a <path id>
 * or a <pattern id> makes the second one render blank.
 */
export default function Seal({
  uid,
  className = "",
  ring = true,
  title = "LivingStone Community Church",
}: {
  uid: string;
  className?: string;
  /** Draw the lettered ring. Off = just the stone and cross, for small marks. */
  ring?: boolean;
  title?: string;
}) {
  const ringPath = `seal-ring-${uid}`;
  const stoneFill = `seal-stone-${uid}`;
  const grain = `seal-grain-${uid}`;

  return (
    <svg viewBox="0 0 200 200" role="img" aria-label={title} className={className}>
      <defs>
        {/* The stone itself: a lit boulder face, light falling from the upper left. */}
        <radialGradient id={stoneFill} cx="36%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#5d5547" />
          <stop offset="48%" stopColor="#36312a" />
          <stop offset="100%" stopColor="#15130f" />
        </radialGradient>
        <filter id={grain} x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" seed="7" result="n" />
          <feColorMatrix in="n" type="saturate" values="0" result="g" />
          <feComponentTransfer in="g" result="grain">
            <feFuncA type="linear" slope="0.5" intercept="0" />
          </feComponentTransfer>
          <feComposite in="grain" in2="SourceGraphic" operator="in" />
        </filter>
        <path
          id={ringPath}
          d="M 100,100 m -84,0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
          fill="none"
        />
      </defs>

      {ring && (
        <>
          <circle cx="100" cy="100" r="97" fill="none" stroke="var(--gold)" strokeWidth="2" />
          <circle cx="100" cy="100" r="92" fill="none" stroke="var(--gold)" strokeWidth="0.75" opacity="0.65" />
          <text
            fill="var(--gold)"
            style={{
              fontFamily: "var(--font-carved)",
              fontSize: "13.5px",
              fontWeight: 600,
              letterSpacing: "0.04em",
            }}
          >
            <textPath href={`#${ringPath}`} startOffset="2%" textLength="500" lengthAdjust="spacing">
              KNOW CHRIST · PREACH CHRIST · GLORIFY CHRIST ·
            </textPath>
          </text>
        </>
      )}

      {/* The stone */}
      <circle cx="100" cy="100" r={ring ? 72 : 96} fill={`url(#${stoneFill})`} />
      <circle cx="100" cy="100" r={ring ? 72 : 96} fill="#ffffff" opacity="0.22" filter={`url(#${grain})`} />
      {/* A few quarried facets, so it reads as rock and not a disc */}
      <g stroke="#0d0b08" strokeWidth="1.1" opacity="0.5" fill="none">
        <path d={ring ? "M 44,78 L 70,96 L 56,130" : "M 28,70 L 62,94 L 42,140"} />
        <path d={ring ? "M 150,70 L 136,104 L 158,126" : "M 172,58 L 152,104 L 180,136"} />
        <path d={ring ? "M 84,34 L 96,56" : "M 80,16 L 96,46"} />
      </g>
      <circle
        cx="100"
        cy="100"
        r={ring ? 72 : 96}
        fill="none"
        stroke="var(--gold)"
        strokeWidth={ring ? 2 : 2.5}
        opacity="0.9"
      />

      {/* The cross */}
      <g fill="var(--paper)">
        <rect x="92.5" y={ring ? 38 : 20} width="15" height={ring ? 124 : 160} rx="1.5" />
        <rect x={ring ? 64 : 48} y={ring ? 70 : 60} width={ring ? 72 : 104} height="15" rx="1.5" />
      </g>
      {/* The sweep at the foot of the cross, as on their mark */}
      <path
        d={
          ring
            ? "M 62,150 C 80,138 120,162 140,146"
            : "M 44,170 C 70,154 130,186 158,164"
        }
        fill="none"
        stroke="var(--gold)"
        strokeWidth={ring ? 5 : 6}
        strokeLinecap="round"
        opacity="0.95"
      />
    </svg>
  );
}
