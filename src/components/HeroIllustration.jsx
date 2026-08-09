export default function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 460 300"
      className="hero-illustration"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustration of analytics dashboard on a laptop"
    >
      <defs>
        <linearGradient id="glowRing" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--brand-violet)" />
          <stop offset="100%" stopColor="var(--brand-blue)" />
        </linearGradient>
        <linearGradient id="laptopScreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1b2a6b" />
          <stop offset="100%" stopColor="#111a44" />
        </linearGradient>
        <linearGradient id="barGrad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="var(--brand-blue)" />
          <stop offset="100%" stopColor="var(--brand-violet)" />
        </linearGradient>
      </defs>

      {/* floor glow */}
      <ellipse cx="230" cy="272" rx="150" ry="14" fill="url(#glowRing)" opacity="0.18" />

      {/* orbiting ring */}
      <circle
        cx="230"
        cy="160"
        r="118"
        fill="none"
        stroke="url(#glowRing)"
        strokeWidth="1"
        opacity="0.35"
      />
      <circle
        cx="230"
        cy="160"
        r="96"
        fill="none"
        stroke="url(#glowRing)"
        strokeWidth="1"
        opacity="0.22"
      />

      {/* laptop base */}
      <rect x="120" y="210" width="220" height="10" rx="4" fill="url(#glowRing)" opacity="0.85" />
      <path d="M132 210 L150 130 H310 L328 210 Z" fill="#182047" stroke="#2a3a80" strokeWidth="1" />

      {/* laptop screen */}
      <rect x="150" y="70" width="160" height="100" rx="8" fill="url(#laptopScreen)" stroke="#3a4ba0" strokeWidth="1.5" />
      <rect x="160" y="80" width="140" height="80" rx="4" fill="#0d1436" />

      {/* bar chart inside screen */}
      <rect x="172" y="128" width="14" height="24" rx="2" fill="url(#barGrad)" />
      <rect x="194" y="112" width="14" height="40" rx="2" fill="url(#barGrad)" opacity="0.85" />
      <rect x="216" y="120" width="14" height="32" rx="2" fill="url(#barGrad)" opacity="0.7" />
      <rect x="238" y="100" width="14" height="52" rx="2" fill="url(#barGrad)" />
      <rect x="260" y="116" width="14" height="36" rx="2" fill="url(#barGrad)" opacity="0.8" />

      {/* donut chart card */}
      <g transform="translate(96, 176)">
        <rect x="0" y="0" width="72" height="72" rx="16" fill="#141d47" stroke="#33417f" strokeWidth="1" />
        <circle cx="36" cy="36" r="20" fill="none" stroke="#26306b" strokeWidth="8" />
        <circle
          cx="36"
          cy="36"
          r="20"
          fill="none"
          stroke="url(#glowRing)"
          strokeWidth="8"
          strokeDasharray="80 126"
          strokeLinecap="round"
          transform="rotate(-90 36 36)"
        />
      </g>

      {/* graduation cap card */}
      <g transform="translate(292, 44)">
        <rect x="0" y="0" width="64" height="64" rx="16" fill="#141d47" stroke="#33417f" strokeWidth="1" />
        <path
          d="M32 18 L52 26 L32 34 L12 26 Z"
          fill="url(#glowRing)"
        />
        <path d="M20 30 V38 C20 41 26 44 32 44 C38 44 44 41 44 38 V30" fill="none" stroke="url(#glowRing)" strokeWidth="2" />
        <line x1="52" y1="26" x2="52" y2="36" stroke="url(#glowRing)" strokeWidth="2" />
      </g>

      {/* document card */}
      <g transform="translate(300, 176)">
        <rect x="0" y="0" width="64" height="64" rx="16" fill="#141d47" stroke="#33417f" strokeWidth="1" />
        <rect x="16" y="14" width="32" height="36" rx="3" fill="none" stroke="url(#glowRing)" strokeWidth="2" />
        <line x1="22" y1="24" x2="42" y2="24" stroke="url(#glowRing)" strokeWidth="2" />
        <line x1="22" y1="32" x2="42" y2="32" stroke="url(#glowRing)" strokeWidth="2" />
        <line x1="22" y1="40" x2="36" y2="40" stroke="url(#glowRing)" strokeWidth="2" />
      </g>

      {/* floating dots */}
      <circle cx="90" cy="100" r="3" fill="var(--brand-violet)" opacity="0.8" />
      <circle cx="370" cy="130" r="3" fill="var(--brand-blue)" opacity="0.8" />
      <circle cx="360" cy="230" r="3" fill="var(--brand-violet)" opacity="0.7" />
      <circle cx="80" cy="220" r="2.5" fill="var(--brand-blue)" opacity="0.7" />
    </svg>
  );
}
