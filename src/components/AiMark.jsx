export default function AiMark({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="AI logo"
    >
      <defs>
        <linearGradient id="aiMarkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f5a623" />
          <stop offset="55%" stopColor="#7c3aed" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="none" stroke="url(#aiMarkGrad)" strokeWidth="3" />
      <circle cx="32" cy="32" r="24" fill="#0b1330" />
      <path d="M32 20 L46 27 L32 34 L18 27 Z" fill="url(#aiMarkGrad)" />
      <path d="M23 30 V37 C23 40 27 42.5 32 42.5 C37 42.5 41 40 41 37 V30" fill="none" stroke="url(#aiMarkGrad)" strokeWidth="2.2" />
      <line x1="46" y1="27" x2="46" y2="35" stroke="url(#aiMarkGrad)" strokeWidth="2.2" />
    </svg>
  );
}
