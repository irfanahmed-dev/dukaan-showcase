import { CREATOR } from "@/data/creator";

/** Signature Myrova Studio mark and creator attribution pill. */
export function MyrovaLogo({ compact = false }) {
  return (
    <span className="myrova-logo">
      <svg viewBox="0 0 32 32" width={compact ? 26 : 32} height={compact ? 26 : 32} aria-hidden="true">
        <rect
          width="32"
          height="32"
          rx="9"
          fill="#090B0A"
          stroke="rgba(255,255,255,0.18)"
        />
        <path
          d="M8 23V10l8 8.5L24 10v13"
          fill="none"
          stroke="#3DDC97"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="6.5" r="2.2" fill="#F2B544" />
      </svg>
      <span className="myrova-logo-text">
        <strong>{CREATOR.studio.split(" ")[0]}</strong>
        <em> studio</em>
      </span>
    </span>
  );
}
