/** Bespoke inline SVG editorial artwork for Mallikarujana Car Wash. */
export default function BusinessArtwork({ business }) {
  return (
    <div className="artwork-card">
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="autoAmber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <rect
          x="16"
          y="16"
          width="288"
          height="188"
          rx="22"
          fill="rgba(255,255,255,0.05)"
          stroke="rgba(245,158,11,0.34)"
        />
        <path
          d="M58 134 L82 94 C90 80 104 74 124 74 H196 C214 74 228 82 238 96 L262 134"
          fill="none"
          stroke="url(#autoAmber)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M48 134 H272 V148 C272 154 267 158 261 158 H59 C53 158 48 154 48 148 Z"
          fill="rgba(245,158,11,0.18)"
          stroke="#F8FAFC"
          strokeWidth="2.2"
        />
        <circle cx="96" cy="158" r="16" fill="#0E1318" stroke="url(#autoAmber)" strokeWidth="3" />
        <circle cx="224" cy="158" r="16" fill="#0E1318" stroke="url(#autoAmber)" strokeWidth="3" />
        <path d="M224 54 L228 64 L238 68 L228 72 L224 82 L220 72 L210 68 L220 64 Z" fill="#FCD34D" />
        <text
          x="160"
          y="192"
          textAnchor="middle"
          fill="rgba(255,255,255,0.86)"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="1.6"
        >
          PPF • CERAMIC • TEFLON • PAINT
        </text>
      </svg>
      <div className="artwork-meta">
        <div>
          <span className="mono-label">Suggested Domain</span>
          <strong>{business.domainIdea}</strong>
        </div>
        <span className="status-pill">Ready to Launch</span>
      </div>
    </div>
  );
}
