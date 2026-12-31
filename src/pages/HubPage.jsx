import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MessageCircle,
  Copy,
  ExternalLink,
  Search,
  Github,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { BUSINESSES } from "@/data/businesses";
import { CREATOR } from "@/data/creator";
import { MyrovaLogo } from "@/components/MyrovaMark";
import GitHubPublishModal from "@/components/GitHubPublishModal";

/** Pro-level Pitch & Demo Command Center crafted by Irfan Ahmed (Myrova Studio). */
export default function HubPage() {
  const [cityFilter, setCityFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [ghOpen, setGhOpen] = useState(false);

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
      toast.success(`Hinglish call script copied for ${name}`);
    } catch {
      toast.info("Clipboard blocked — select and copy script manually.");
    }
  };

  return (
    <div className="hub-shell grain">
      <div className="hub-container">
        <div className="hub-topbar">
          <div className="hub-brand-row">
            <MyrovaLogo />
            <span className="creator-chip">Built by {CREATOR.name}</span>
          </div>
          <div className="hub-top-actions">
            <button
              type="button"
              className="gh-trigger-btn"
              onClick={() => setGhOpen(true)}
            >
              <Github size={15} /> GitHub Publish &amp; Share Links
            </button>
          </div>
        </div>

        <motion.header
          className="hub-hero"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="eyebrow">
              {CREATOR.studio} × Verified Local Dukaan Outreach
            </span>
            <h1>
              {BUSINESSES.length} Verified {BUSINESSES.length === 1 ? "Business" : "Shops"}.{" "}
              <span className="serif-italic">Pro Live {BUSINESSES.length === 1 ? "Demo" : "Demos"}</span> Ready to Pitch.
            </h1>
            <p>
              Verified local {BUSINESSES.length === 1 ? "business" : "businesses"} operating without a standalone website. Call
              or WhatsApp the owner, walk through their current digital gaps, and
              launch the custom branded {BUSINESSES.length === 1 ? "demo" : "demos"} built by <strong>{CREATOR.name}</strong>.
            </p>
          </div>
          <div className="hub-stats">
            <div className="stat-tile">
              <strong>{BUSINESSES.length}</strong>
              <span>{BUSINESSES.length === 1 ? "Active Lead" : "Active Leads"}</span>
            </div>
            <div className="stat-tile">
              <strong>{BUSINESSES.length}</strong>
              <span>{BUSINESSES.length === 1 ? "Branded Demo" : "Branded Demos"}</span>
            </div>
            <div className="stat-tile">
              <strong>{BUSINESSES[0]?.city || "Hyderabad"}</strong>
              <span>Kondapur &amp; Gachibowli</span>
            </div>
            <div className="stat-tile">
              <strong>0% Fee</strong>
              <span>Direct WhatsApp</span>
            </div>
          </div>
        </motion.header>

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
            <motion.article
              key={b.slug}
              className="lead-card"
              style={{ "--card-accent": b.theme.accent }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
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
                {b.email && (
                  <div className="contact-row">
                    <span className="label">Email:</span>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </div>
                )}
                {b.instagramHandle && (
                  <div className="contact-row">
                    <span className="label">Insta:</span>
                    <a href={b.instagram} target="_blank" rel="noreferrer">
                      {b.instagramHandle}
                    </a>
                  </div>
                )}
                <div className="contact-row">
                  <span className="label">Domain:</span>
                  <span className="val mono-inline">{b.domainIdea}</span>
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

              <div className="mini-upgrade-strip">
                <div>
                  <span className="sec-label" style={{ color: "#f87171" }}>
                    Current Gap
                  </span>
                  <p>{b.beforeAfter.before[0]}</p>
                </div>
                <ArrowRight size={14} className="arrow-sep" />
                <div>
                  <span className="sec-label" style={{ color: "#34d399" }}>
                    Your Demo Fix
                  </span>
                  <p>
                    <CheckCircle2 size={12} style={{ verticalAlign: "middle" }} />{" "}
                    {b.beforeAfter.after[0]}
                  </p>
                </div>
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
                  <ExternalLink size={15} /> Open Pro Website Demo →
                </Link>
                <a className="act-btn act-call" href={`tel:+${b.phoneRaw}`}>
                  <Phone size={15} /> Call Now
                </a>
                <a
                  className="act-btn act-wa"
                  target="_blank"
                  rel="noreferrer"
                  href={`https://wa.me/${b.phoneRaw}?text=${encodeURIComponent(
                    `Namaste ${b.name} team! Main ${CREATOR.name} (${CREATOR.studio}) bol raha hoon. Maine aapke business ke liye ek custom website demo banaya hai. Kya main aapko dikha sakta hoon?`
                  )}`}
                >
                  <MessageCircle size={15} /> WhatsApp
                </a>
                {b.email && (
                  <a className="act-btn act-mail" href={`mailto:${b.email}`}>
                    <Mail size={15} /> {b.email}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </main>

        <footer className="hub-footer">
          <div className="hub-footer-inner">
            <div>
              <MyrovaLogo compact />
              <p className="hub-footer-note">
                {CREATOR.tagline} • {CREATOR.city}
              </p>
            </div>
            <div className="hub-footer-links">
              <a href={`mailto:${CREATOR.email}`}>{CREATOR.email}</a>
              <a
                href={`https://wa.me/${CREATOR.whatsappRaw}`}
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp {CREATOR.whatsappDisplay}
              </a>
            </div>
          </div>
          <div className="hub-watermark" aria-hidden="true">
            Myrova
          </div>
        </footer>
      </div>

      <GitHubPublishModal
        open={ghOpen}
        onClose={() => setGhOpen(false)}
        businesses={BUSINESSES}
      />
    </div>
  );
}
