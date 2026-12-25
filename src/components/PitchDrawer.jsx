import { X, Copy, Phone, Mail, MessageCircle } from "lucide-react";
import { toast } from "sonner";

/** Slide-up drawer showing the business's verified contact, problems & Hinglish call script. */
export default function PitchDrawer({ business, open, onClose }) {
  if (!open || !business) return null;

  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(business.pitchHinglish);
      toast.success("Hinglish call script copied!");
    } catch {
      toast.info("Copy manually from the script box.");
    }
  };

  return (
    <div
      className="drawer-backdrop"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="drawer-panel">
        <div className="drawer-head">
          <div>
            <span className="eyebrow-sm">Caller Pitch Notes</span>
            <h3>{business.name}</h3>
          </div>
          <button className="icon-close" onClick={onClose} aria-label="Close pitch notes">
            <X size={18} />
          </button>
        </div>

        <div style={{ fontSize: "13.5px", color: "#475569" }}>
          <strong>Problems to discuss on call:</strong>
          <ul style={{ paddingLeft: "18px", marginTop: "6px", display: "grid", gap: "4px" }}>
            {business.problems.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

        <div
          style={{
            background: "#f8fafc",
            border: "1px dashed #cbd5e1",
            borderRadius: "12px",
            padding: "12px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <strong style={{ fontSize: "12.5px" }}>Hinglish Script</strong>
            <button
              type="button"
              onClick={copyScript}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "4px",
                background: "#0f172a",
                color: "#fff",
                border: "none",
                borderRadius: "6px",
                padding: "4px 9px",
                fontSize: "11.5px",
                cursor: "pointer",
              }}
            >
              <Copy size={12} /> Copy
            </button>
          </div>
          <p style={{ fontSize: "13px", color: "#334155" }}>{business.pitchHinglish}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
          <a className="act-btn act-call" href={`tel:+${business.phoneRaw}`}>
            <Phone size={15} /> Call Now
          </a>
          <a
            className="act-btn act-wa"
            target="_blank"
            rel="noreferrer"
            href={`https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(
              `Namaste ${business.name} team! Maine aapke liye ek custom website demo banaya hai. Kya main link share karoon?`
            )}`}
          >
            <MessageCircle size={15} /> WhatsApp
          </a>
          {business.email && (
            <a className="act-btn act-mail" href={`mailto:${business.email}`}>
              <Mail size={15} /> {business.email}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
