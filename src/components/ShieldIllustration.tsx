export default function ShieldIllustration() {
  return (
    <svg viewBox="0 0 420 420" width="100%" height="100%" role="img" aria-label="Cybersecurity shield illustration">
      <defs>
        <linearGradient id="shieldGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#2563eb" />
        </linearGradient>
        <radialGradient id="glow" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle cx="210" cy="200" r="190" fill="url(#glow)" />

      {/* orbiting context nodes */}
      {[
        [70, 90],
        [350, 110],
        [60, 300],
        [360, 300],
        [210, 40],
      ].map(([x, y], i) => (
        <g key={i} opacity={0.8}>
          <line x1={x} y1={y} x2={210} y2={200} stroke="#93c5fd" strokeWidth={1.5} strokeDasharray="4 4" />
          <circle cx={x} cy={y} r={10} fill="#1e293b" stroke="#60a5fa" strokeWidth={2} />
        </g>
      ))}

      {/* shield body */}
      <path
        d="M210 55 L320 95 V205 C320 285 275 335 210 365 C145 335 100 285 100 205 V95 Z"
        fill="url(#shieldGrad)"
        stroke="#1e40af"
        strokeWidth={3}
      />
      <path
        d="M210 85 L295 118 V205 C295 268 260 308 210 333 C160 308 125 268 125 205 V118 Z"
        fill="#0f172a"
        opacity={0.25}
      />

      {/* lock icon */}
      <rect x="176" y="190" width="68" height="54" rx="8" fill="#f8fafc" />
      <path
        d="M188 190 v-18 a22 22 0 0 1 44 0 v18"
        fill="none"
        stroke="#f8fafc"
        strokeWidth={10}
        strokeLinecap="round"
      />
      <circle cx="210" cy="212" r="7" fill="#2563eb" />
      <rect x="206" y="214" width="8" height="16" rx="3" fill="#2563eb" />
    </svg>
  );
}
