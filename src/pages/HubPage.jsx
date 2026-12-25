import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MessageCircle, Copy, ExternalLink, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { BUSINESSES } from "@/data/businesses";

/** Main Pitch & Demo Launcher Hub for calling and onboarding local dukaan leads. */
export default function HubPage() {
  const [cityFilter, setCityFilter] = useState("All");
  const [query, setQuery] = useState("");

  const cities = useMemo(
    () => ["All", ...new Set(BUSINESSES.map((b) => b.city))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return BUSINESSES.filter((b) => {
      const cityOk = cityFilter === "All" || b.city === cityFilter;
      const qOk =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.city.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q);
      return cityOk && qOk;
    });
  }, [cityFilter, query]);

  const copyPitch = async (text, name) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`Call script copied for ${name}`);
    } catch {
      toast.info("Clipboard blocked — select and copy script manually.");
    }
  };

  return (
    <div className="hub-shell">
      <div className="hub-container">
        <header className="hub-hero">
          <div>
            <span className="eyebrow">
              <Sparkles size={13} /> Git-Connected React Demo Hub
            </span>
            <h1>Local Dukaan Leads &amp; Live Website Demos</h1>
            <p>
              Verified Indian local businesses operating without a standalone website. Call or
              WhatsApp them directly, understand their problems, and launch their custom live demo
              to show exactly how their shop will look online.
            </p>
          </div>
          <div className="hub-stats">
            <div className="stat-tile">
              <strong>{BUSINESSES.length}</strong>
              <span>Verified Leads</span>
            </div>
            <div className="stat-tile">
              <strong>{BUSINESSES.length}</strong>
              <span>Custom Live Demos</span>
            </div>
            <div className="stat-tile">
              <strong>3 Metros</strong>
              <span>Mumbai, Delhi, Hyd</span>
            </div>
            <div className="stat-tile">
              <strong>0% Fee</strong>
              <span>Direct WhatsApp Flow</span>
            </div>
          </div>
        </header>

        <div className="hub-controls">
          <div className="pill-group">
            {cities.map((c) => (
              <button
                key={c}
                type="button"
                className={`pill ${cityFilter === c ? "active" : ""}`}
                onClick={() => setCityFilter(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="search-wrap">
            <Search size={16} />
            <input
              className="search-input"
              type="search"
              placeholder="Search shop, city, or niche..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <main className="leads-grid">
          {filtered.map((b, idx) => (
            <article
              key={b.slug}
              className="lead-card"
              style={{ "--card-accent": b.theme.accent }}
            >
              <div>
                <div className="badge-row">
                  <span className="badge-num">#{String(idx + 1).padStart(2, "0")}</span>
                  <span className="badge-cat">{b.category}</span>
                  <span className="badge-city">{b.city}</span>
                </div>
                <h2>{b.name}</h2>
                <p className="lead-address">{b.address}</p>
              </div>

              <div className="contact-card">
                <div className="contact-row">
                  <span className="label">Phone:</span>
                  <a href={`tel:+${b.phoneRaw}`}>{b.phoneDisplay}</a>
                </div>
                <div className="contact-row">
                  <span className="label">Email:</span>
                  <a href={`mailto:${b.email}`}>{b.email}</a>
                </div>
                <div className="contact-row">
                  <span className="label">Hours:</span>
                  <span className="val">{b.hours}</span>
                </div>
              </div>

              <div>
                <div className="sec-label">Current Presence (No Standalone Website)</div>
                <div className="tag-row">
                  {b.currentPresence.map((p) => (
                    <span className="presence-tag" key={p}>
                      {p}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <div className="sec-label">Problems to Discuss on Call</div>
                <ul className="problems-list">
                  {b.problems.map((prob) => (
                    <li key={prob}>{prob}</li>
                  ))}
                </ul>
              </div>

              <div className="pitch-box">
                <div className="pitch-head">
                  <span>Hinglish Call Script</span>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={() => copyPitch(b.pitchHinglish, b.name)}
                  >
                    <Copy size={12} /> Copy
                  </button>
                </div>
                <p className="pitch-text">{b.pitchHinglish}</p>
              </div>

              <div className="card-actions">
                <Link className="act-btn act-primary" to={`/demo/${b.slug}`}>
                  <ExternalLink size={15} /> Open Live Interactive Demo →
                </Link>
                <a className="act-btn act-call" href={`tel:+${b.phoneRaw}`}>
                  <Phone size={15} /> Call Now
                </a>
                <a
                  className="act-btn act-wa"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/${b.phoneRaw}?text=${encodeURIComponent(
                    `Namaste ${b.name} team! Maine aapke business ke liye ek custom website demo banaya hai. Kya main aapko dikha sakta hoon?`
                  )}`}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                <a className="act-btn act-mail" href={`mailto:${b.email}`}>
                  <Mail size={15} /> Email ({b.email})
                </a>
              </div>
            </article>
          ))}
        </main>
      </div>
    </div>
  );
}
