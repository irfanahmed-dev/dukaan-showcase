/** Bespoke inline SVG editorial artwork per business niche. */
export default function BusinessArtwork({ variant, business }) {
  if (variant === "gym") {
    return (
      <div className="artwork-card">
        <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
          <defs>
            <linearGradient id="ironRed" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="50%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </linearGradient>
            <linearGradient id="ironSteel" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E4E4E7" />
              <stop offset="50%" stopColor="#71717A" />
              <stop offset="100%" stopColor="#F4F4F5" />
            </linearGradient>
          </defs>
          <rect
            x="16"
            y="16"
            width="288"
            height="188"
            rx="22"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(239,68,68,0.38)"
          />
          {/* Crown emblem */}
          <path
            d="M132 72 L140 52 L160 66 L180 52 L188 72 Z"
            fill="rgba(239,68,68,0.18)"
            stroke="url(#ironRed)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          {/* 3-Floor signal bars */}
          <rect x="116" y="84" width="88" height="4" rx="2" fill="rgba(239,68,68,0.35)" />
          <rect x="128" y="84" width="64" height="4" rx="2" fill="#EF4444" />
          {/* Barbell bar */}
          <rect x="52" y="120" width="216" height="8" rx="4" fill="url(#ironSteel)" />
          {/* Left plates */}
          <rect x="64" y="96" width="12" height="56" rx="4" fill="#18181B" stroke="url(#ironRed)" strokeWidth="2.4" />
          <rect x="80" y="102" width="11" height="44" rx="3.5" fill="rgba(239,68,68,0.2)" stroke="#F4F4F5" strokeWidth="2" />
          <rect x="94" y="109" width="8" height="30" rx="2.5" fill="url(#ironRed)" />
          {/* Right plates */}
          <rect x="244" y="96" width="12" height="56" rx="4" fill="#18181B" stroke="url(#ironRed)" strokeWidth="2.4" />
          <rect x="229" y="102" width="11" height="44" rx="3.5" fill="rgba(239,68,68,0.2)" stroke="#F4F4F5" strokeWidth="2" />
          <rect x="218" y="109" width="8" height="30" rx="2.5" fill="url(#ironRed)" />
          {/* Subtle floor ticks */}
          <text
            x="160"
            y="174"
            textAnchor="middle"
            fill="#FCA5A5"
            fontSize="8.5"
            fontWeight="700"
            letterSpacing="2"
          >
            3 FLOORS • KONDAPUR
          </text>
          <text
            x="160"
            y="192"
            textAnchor="middle"
            fill="rgba(255,255,255,0.88)"
            fontSize="9.5"
            fontWeight="700"
            letterSpacing="1.6"
          >
            STRENGTH • CARDIO • PT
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
