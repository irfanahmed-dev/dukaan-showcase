/** Bespoke inline SVG editorial artwork tailored to each business vertical. */
export default function BusinessArtwork({ variant, business }) {
  const accent = business.theme.accent;

  const visuals = {
    cardetailing: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="autoAmber" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="100%" stopColor="#D97706" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.05)" stroke="rgba(245,158,11,0.34)" />
        <path
          d="M58 134 L82 94 C90 80 104 74 124 74 H196 C214 74 228 82 238 96 L262 134"
          fill="none"
          stroke="url(#autoAmber)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path d="M48 134 H272 V148 C272 154 267 158 261 158 H59 C53 158 48 154 48 148 Z" fill="rgba(245,158,11,0.18)" stroke="#F8FAFC" strokeWidth="2.2" />
        <circle cx="96" cy="158" r="16" fill="#0E1318" stroke="url(#autoAmber)" strokeWidth="3" />
        <circle cx="224" cy="158" r="16" fill="#0E1318" stroke="url(#autoAmber)" strokeWidth="3" />
        <path d="M224 54 L228 64 L238 68 L228 72 L224 82 L220 72 L210 68 L220 64 Z" fill="#FCD34D" />
        <text x="160" y="192" textAnchor="middle" fill="rgba(255,255,255,0.86)" fontSize="9.5" fontWeight="700" letterSpacing="1.6">
          PPF • CERAMIC • TEFLON • PAINT
        </text>
      </svg>
    ),
    sistersmuse: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="museRose" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F9D5DD" />
            <stop offset="100%" stopColor="#D48294" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(249,213,221,0.28)" />
        <circle cx="160" cy="100" r="64" fill="#FCF4EE" stroke="url(#museRose)" strokeWidth="2.6" />
        <circle cx="160" cy="100" r="56" fill="none" stroke="rgba(184,74,98,0.28)" strokeWidth="1.2" strokeDasharray="3 3" />
        <path d="M148 56 C138 66 138 82 146 92 C142 98 144 106 152 108 C156 110 164 108 168 100 C172 90 172 72 162 60" fill="none" stroke="#8C3B4E" strokeWidth="2.2" strokeLinecap="round" />
        <text x="160" y="124" textAnchor="middle" fill="#2C161D" fontSize="14" fontWeight="700" fontStyle="italic" fontFamily="Georgia, serif">
          Sister&apos;s Muse
        </text>
        <text x="160" y="140" textAnchor="middle" fill="#8C3B4E" fontSize="7.2" fontWeight="700" letterSpacing="1.4">
          PREMIUM UNISEX SALON
        </text>
        <text x="160" y="186" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="9.5" fontWeight="700" letterSpacing="1.6">
          NAILS • BEAUTY • SELF-CARE
        </text>
      </svg>
    ),
    grabasip: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="pineGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFE082" />
            <stop offset="100%" stopColor="#F4A922" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" />
        <circle cx="160" cy="100" r="64" fill="#FCFBF5" stroke="#A7DFB9" strokeWidth="2.5" />
        <circle cx="160" cy="100" r="56" fill="none" stroke="#629460" strokeWidth="1.5" strokeDasharray="5 4" />
        <path d="M148 64 L160 44 L172 64 M140 68 L155 52 M180 68 L165 52" fill="none" stroke="#2D7A47" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="160" cy="96" rx="22" ry="26" fill="url(#pineGold)" stroke="#9A6408" strokeWidth="2" />
        <circle cx="152" cy="92" r="2.5" fill="#18261D" />
        <circle cx="168" cy="92" r="2.5" fill="#18261D" />
        <path d="M153 102 Q160 109 167 102" fill="none" stroke="#18261D" strokeWidth="2.2" strokeLinecap="round" />
        <text x="160" y="140" textAnchor="middle" fill="#16422C" fontSize="10.5" fontWeight="800" letterSpacing="1.2">
          GRAB A SIP
        </text>
        <text x="160" y="186" textAnchor="middle" fill="rgba(255,255,255,0.88)" fontSize="9.5" fontWeight="700" letterSpacing="1.6">
          SMOOTHIES • JUICES • FRUIT BOX
        </text>
      </svg>
    ),
    q8salon: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="q8Gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F8E29C" />
            <stop offset="50%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9A761E" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.05)" stroke="rgba(212,175,55,0.32)" />
        <circle cx="160" cy="100" r="64" fill="#0B0907" stroke="url(#q8Gold)" strokeWidth="2.8" />
        <circle cx="160" cy="100" r="56" fill="none" stroke="rgba(212,175,55,0.35)" strokeWidth="1" strokeDasharray="3 3" />
        <text x="160" y="106" textAnchor="middle" fill="url(#q8Gold)" fontSize="34" fontWeight="800" fontFamily="serif">
          Q8
        </text>
        <text x="160" y="132" textAnchor="middle" fill="#F5E6B8" fontSize="8.5" fontWeight="700" letterSpacing="2">
          UNISEX SALON
        </text>
        <text x="160" y="186" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="9.5" fontWeight="700" letterSpacing="1.6">
          CURLS • HIGHLIGHTS • NAILS • BRIDAL
        </text>
      </svg>
    ),
    salon: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <defs>
          <linearGradient id="salonGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4D392" />
            <stop offset="100%" stopColor="#B88332" />
          </linearGradient>
        </defs>
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <rect x="96" y="28" width="128" height="164" rx="64" fill="rgba(200,157,84,0.12)" stroke="url(#salonGold)" strokeWidth="2.5" />
        <circle cx="136" cy="128" r="18" fill="none" stroke="url(#salonGold)" strokeWidth="3" />
        <circle cx="184" cy="128" r="18" fill="none" stroke="url(#salonGold)" strokeWidth="3" />
        <path d="M148 114 L182 54 M172 114 L138 54" stroke="#FFF7E8" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="160" cy="86" r="3.5" fill={accent} />
        <text x="160" y="172" textAnchor="middle" fill="rgba(255,255,255,0.78)" fontSize="10" fontWeight="700" letterSpacing="2">
          HAIR • KERATIN • BRIDAL
        </text>
      </svg>
    ),
    boutique: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <path
          d="M84 186 V96 C84 56 130 40 160 28 C190 40 236 56 236 96 V186 Z"
          fill="rgba(201,154,73,0.13)"
          stroke={accent}
          strokeWidth="2.2"
        />
        <path
          d="M112 186 V106 C112 78 142 66 160 56 C178 66 208 78 208 106 V186"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.4"
          strokeDasharray="4 4"
        />
        <polygon points="160,82 178,108 160,134 142,108" fill="none" stroke="#F8E7C2" strokeWidth="2.2" />
        <circle cx="160" cy="108" r="5" fill={accent} />
        <text x="160" y="164" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="10" fontWeight="700" letterSpacing="2">
          COUTURE LOOKBOOK
        </text>
      </svg>
    ),
    cafe: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <path d="M126 62 Q118 48 128 36 M158 58 Q150 44 160 32 M190 62 Q182 48 192 36" fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M104 82 H214 V126 C214 152 190 166 159 166 C128 166 104 152 104 126 Z" fill="rgba(224,122,43,0.22)" stroke="#FFF0E2" strokeWidth="2.5" />
        <path d="M214 92 H228 C240 92 244 102 244 110 C244 120 236 128 226 128 H214" fill="none" stroke="#FFF0E2" strokeWidth="2.5" />
        <ellipse cx="159" cy="174" rx="68" ry="7" fill="rgba(255,255,255,0.24)" />
        <text x="160" y="196" textAnchor="middle" fill="rgba(255,255,255,0.8)" fontSize="10" fontWeight="700" letterSpacing="2">
          QR MENU • ZERO FEE ORDER
        </text>
      </svg>
    ),
    organic: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <path d="M160 156 C115 142 98 96 124 62 C156 70 176 102 160 156 Z" fill="rgba(212,136,42,0.28)" stroke="#D9F0DF" strokeWidth="2.2" />
        <path d="M160 156 C205 142 222 96 196 62 C164 70 144 102 160 156 Z" fill="rgba(61,220,151,0.18)" stroke="#D9F0DF" strokeWidth="2.2" />
        <line x1="160" y1="68" x2="160" y2="166" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="160" cy="52" r="8" fill={accent} />
        <text x="160" y="186" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="10" fontWeight="700" letterSpacing="2">
          VEDIC GHEE • ORGANIC STAPLES
        </text>
      </svg>
    ),
    clinic: (
      <svg viewBox="0 0 320 220" className="art-svg" aria-hidden="true">
        <rect x="16" y="16" width="288" height="188" rx="22" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.18)" />
        <path d="M160 36 L224 60 V112 C224 148 196 172 160 184 C124 172 96 148 96 112 V60 Z" fill="rgba(22,152,115,0.18)" stroke="#A7F3D0" strokeWidth="2.2" />
        <path d="M108 110 H134 L146 84 L160 134 L174 98 L184 110 H212" fill="none" stroke="#3DDC97" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="160" y="198" textAnchor="middle" fill="rgba(255,255,255,0.82)" fontSize="10" fontWeight="700" letterSpacing="1.8">
          HOME SAMPLE COLLECTION
        </text>
      </svg>
    ),
  };

  return (
    <div className="artwork-card">
      {visuals[variant] || visuals.organic}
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
