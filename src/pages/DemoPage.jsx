import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Phone,
  Share2,
  MessageSquareText,
  MapPin,
  ChevronDown,
  Star,
  Check,
  X as XIcon,
  Sparkles,
  MessageCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { toast } from "sonner";
import { BUSINESSES } from "@/data/businesses";
import { CREATOR } from "@/data/creator";
import { MyrovaLogo } from "@/components/MyrovaMark";
import BusinessArtwork from "@/components/BusinessArtwork";
import WhatsAppCart from "@/components/WhatsAppCart";
import PitchDrawer from "@/components/PitchDrawer";

/** Split package descriptions like "A + B + C" into structured inclusion pills when applicable. */
function renderDescription(desc) {
  if (desc.includes(" + ")) {
    const parts = desc
      .split(" + ")
      .map((s) => s.replace(/\.$/, "").trim())
      .filter(Boolean);
    if (parts.length >= 2) {
      return (
        <ul className="inclusions-list">
          {parts.map((p) => (
            <li key={p}>
              <Check size={12} /> <span>{p}</span>
            </li>
          ))}
        </ul>
      );
    }
  }
  return <p className="item-desc">{desc}</p>;
}

/** Editorial split heading: bold display + italicized serif accent on last word. */
function EditorialTitle({ name }) {
  const words = name.split(" ");
  if (words.length < 2) return <h1>{name}</h1>;
  const last = words.pop();
  return (
    <h1>
      {words.join(" ")} <span className="hero-serif-word">{last}</span>
    </h1>
  );
}

/** Agency-grade business website demo crafted by Irfan Ahmed (Myrova Studio). */
export default function DemoPage() {
  const { slug } = useParams();
  const business = BUSINESSES.find((b) => b.slug === slug) || BUSINESSES[0];

  const [activeCat, setActiveCat] = useState("All");
  const [searchItem, setSearchItem] = useState("");
  const [cart, setCart] = useState({});
  const [pitchOpen, setPitchOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const defaultSlots = [
    "Morning (10 AM – 1 PM)",
    "Afternoon (1 PM – 5 PM)",
    "Evening (5 PM – 8:30 PM)",
    "Late Evening (8:30 PM – 11 PM)",
  ];
  const timeSlots = business.timeSlots || defaultSlots;

  const formatServiceLabel = (it) =>
    `${it.name} (${it.price === 0 ? "Free" : `₹${it.price}`})`;

  const [bkService, setBkService] = useState(formatServiceLabel(business.items[0]));
  const [bkDate, setBkDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [bkTime, setBkTime] = useState(timeSlots[0]);
  const [bkName, setBkName] = useState("");
  const [bkPhone, setBkPhone] = useState("");
  const [bkNotes, setBkNotes] = useState("");

  useEffect(() => {
    setActiveCat("All");
    setSearchItem("");
    setCart({});
    setPitchOpen(false);
    setOpenFaq(0);
    setBkService(formatServiceLabel(business.items[0]));
    setBkTime((business.timeSlots || defaultSlots)[0]);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [business]);

  const initials = useMemo(
    () =>
      business.name
        .split(" ")
        .filter((w) => w && /[a-z0-9]/i.test(w[0]))
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join(""),
    [business.name]
  );

  const filteredItems = useMemo(() => {
    const q = searchItem.trim().toLowerCase();
    return business.items.filter((item) => {
      const catOk = activeCat === "All" || item.category === activeCat;
      const qOk =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [business.items, activeCat, searchItem]);

  const updateQty = (idx, delta) => {
    setCart((prev) => {
      const next = { ...prev };
      const val = (next[idx] || 0) + delta;
      if (val <= 0) delete next[idx];
      else next[idx] = val;
      return next;
    });
  };

  const handleSelectService = (item) => {
    setBkService(formatServiceLabel(item));
    document.getElementById("booking-section")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const lines = [
      `Hello ${business.name}, I'd like to book an appointment:`,
      `• Service: ${bkService}`,
      `• Date: ${bkDate}`,
      `• Slot: ${bkTime}`,
      `• Name: ${bkName.trim()} (${bkPhone.trim()})`,
      bkNotes.trim() ? `• Notes: ${bkNotes.trim()}` : "",
    ].filter(Boolean);
    window.open(
      `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank"
    );
  };

  const copyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Demo link copied! Ready to send on WhatsApp.");
    } catch {
      toast.info("Copy URL from your browser address bar.");
    }
  };

  const primaryPhone = business.phoneDisplay.split("/")[0].trim();
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${business.name}, ${business.address}`
  )}`;
  const approveWebsiteMsg = `Hi ${CREATOR.name}! I checked the ${business.name} demo you built (${business.domainIdea}). Let's talk about launching this live for my shop.`;

  return (
    <div
      className="demo-shell"
      style={{
        "--primary": business.theme.primary,
        "--accent": business.theme.accent,
        "--accent-soft": business.theme.accentSoft,
        "--bg": business.theme.bg,
        "--surface": business.theme.surface,
        "--text": business.theme.text,
        "--muted": business.theme.muted,
        "--hero-gradient": business.theme.heroGradient,
      }}
    >
      <div className="demo-topbar">
        <Link className="demo-back" to="/">
          <ArrowLeft size={13} /> Hub
        </Link>
        <span className="creator-pill-top">
          <Sparkles size={11} /> {CREATOR.studio} • {CREATOR.name}
        </span>
        <div className="demo-topbar-actions">
          <button type="button" className="mini-btn" onClick={copyShareUrl} aria-label="Share Link">
            <Share2 size={12} /> Share
          </button>
          <button
            type="button"
            className="mini-btn accent"
            onClick={() => setPitchOpen(true)}
          >
            <MessageSquareText size={12} /> Pitch
          </button>
        </div>
      </div>

      <nav className="site-nav">
        <div className="site-nav-inner">
          <div className="brand-wrap">
            <div className="brand-badge">{initials}</div>
            <div className="brand-meta">
              <strong>{business.name}</strong>
              <span>
                {business.city} • {business.category}
              </span>
            </div>
          </div>
          <div className="site-nav-actions">
            <a className="nav-pill soft" href={`tel:+${business.phoneRaw}`}>
              <Phone size={14} /> {primaryPhone}
            </a>
            <a className="nav-pill solid" href="#catalog">
              {business.ctaLabel}
            </a>
          </div>
        </div>
      </nav>

      <section className="site-hero pro-hero">
        <div className="hero-grid-bg" aria-hidden="true" />
        <div className="hero-orb" aria-hidden="true" />
        <motion.div
          className="site-hero-inner"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <span className="hero-chip">{business.heroBadge}</span>
            <EditorialTitle name={business.name} />
            <p className="hero-tagline">{business.tagline}</p>

            <div className="hero-telemetry">
              <span>
                <Clock size={13} /> {business.hours}
              </span>
              <span>
                <ShieldCheck size={13} /> 0% Commission Direct
              </span>
            </div>

            <div className="hero-btns">
              <a className="hero-btn-main" href="#catalog">
                {business.ctaLabel} →
              </a>
              <a className="hero-btn-alt" href={`tel:+${business.phoneRaw}`}>
                <Phone size={15} /> Call {primaryPhone}
              </a>
            </div>
          </div>

          <BusinessArtwork variant={business.artVariant} business={business} />
        </motion.div>
      </section>

      <div className="trust-marquee" aria-label="Store highlights">
        <div className="marquee-track">
          {[...business.marqueeItems, ...business.marqueeItems].map((item, i) => (
            <span className="marquee-item" key={`${item}-${i}`}>
              <span className="marquee-dot">✦</span> {item}
            </span>
          ))}
        </div>
      </div>

      <main className="site-main">
        <section className="highlights-grid">
          {business.highlights.map((h, i) => (
            <motion.div
              className="hl-card pro-hl"
              key={h.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
            >
              <div className="hl-top-row">
                <div className="hl-icon">0{i + 1}</div>
                <span className="hl-check">✓ Verified Flow</span>
              </div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </motion.div>
          ))}
        </section>

        <section id="catalog">
          <div className="catalog-head">
            <div>
              <span className="eyebrow-sm">Curated Interactive Menu</span>
              <h2>{business.itemsHeading}</h2>
            </div>
            <div className="catalog-tools">
              <input
                type="search"
                placeholder="Search services or packs..."
                value={searchItem}
                onChange={(e) => setSearchItem(e.target.value)}
                className="catalog-search"
              />
              {business.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`tab-btn ${activeCat === cat ? "active" : ""}`}
                  onClick={() => setActiveCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="items-grid">
            {filteredItems.map((item, cardIdx) => {
              const idx = business.items.indexOf(item);
              const qty = cart[idx] || 0;
              return (
                <motion.article
                  className="item-card pro-item"
                  key={item.name}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: Math.min(cardIdx * 0.04, 0.2) }}
                >
                  <div className="item-top">
                    <span className="item-cat">
                      {String(idx + 1).padStart(2, "0")} • {item.category}
                    </span>
                    {item.badge && <span className="item-badge">{item.badge}</span>}
                  </div>
                  <h3>{item.name}</h3>
                  {renderDescription(item.desc)}
                  <div className="item-foot">
                    <div>
                      <div className="price">
                        {item.price === 0 ? "Free" : `₹${item.price.toLocaleString("en-IN")}`}
                      </div>
                      <div className="unit">{item.unit}</div>
                    </div>
                    {business.mode === "booking" ? (
                      <button
                        type="button"
                        className="item-btn"
                        onClick={() => handleSelectService(item)}
                      >
                        Select &amp; Book →
                      </button>
                    ) : qty === 0 ? (
                      <button
                        type="button"
                        className="item-btn"
                        onClick={() => updateQty(idx, 1)}
                      >
                        + Add to Bag
                      </button>
                    ) : (
                      <div className="qty-pill">
                        <button type="button" onClick={() => updateQty(idx, -1)}>
                          -
                        </button>
                        <strong>{qty}</strong>
                        <button type="button" onClick={() => updateQty(idx, 1)}>
                          +
                        </button>
                      </div>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {business.mode === "booking" && (
          <section id="booking-section" className="booking-panel">
            <span className="eyebrow-sm">Instant WhatsApp Concierge</span>
            <h2>{business.bookingHeading || `Book Your Visit at ${business.name}`}</h2>
            <p style={{ fontSize: "14px", color: "var(--muted)", marginTop: "4px" }}>
              {business.bookingSub ||
                "Select your service and preferred slot — confirmation opens directly in WhatsApp."}
            </p>
            <form className="booking-form" onSubmit={handleBookingSubmit}>
              <div className="field">
                <label htmlFor="bkService">Service / Package</label>
                <select
                  id="bkService"
                  value={bkService}
                  onChange={(e) => setBkService(e.target.value)}
                >
                  {business.items.map((it) => (
                    <option key={it.name} value={formatServiceLabel(it)}>
                      {it.name} — {it.price === 0 ? "Free" : `₹${it.price.toLocaleString("en-IN")}`}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="bkDate">Preferred Date</label>
                  <input
                    id="bkDate"
                    type="date"
                    value={bkDate}
                    onChange={(e) => setBkDate(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="bkTime">Time Slot</label>
                  <select
                    id="bkTime"
                    value={bkTime}
                    onChange={(e) => setBkTime(e.target.value)}
                  >
                    {timeSlots.map((slot) => (
                      <option key={slot}>{slot}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label htmlFor="bkName">Your Name</label>
                  <input
                    id="bkName"
                    type="text"
                    placeholder="e.g. Rahul Sharma"
                    value={bkName}
                    onChange={(e) => setBkName(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="bkPhone">Mobile Number</label>
                  <input
                    id="bkPhone"
                    type="tel"
                    placeholder="10-digit mobile"
                    value={bkPhone}
                    onChange={(e) => setBkPhone(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="field">
                <label htmlFor="bkNotes">Notes (Optional)</label>
                <input
                  id="bkNotes"
                  type="text"
                  placeholder={
                    business.notesPlaceholder ||
                    "Car model, service requirement, or preferred timing note"
                  }
                  value={bkNotes}
                  onChange={(e) => setBkNotes(e.target.value)}
                />
              </div>
              <button type="submit" className="submit-wa">
                Confirm Slot via WhatsApp →
              </button>
            </form>
          </section>
        )}

        <section className="compare-section">
          <div className="compare-head">
            <span className="eyebrow-sm">Digital Transformation</span>
            <h2>Before vs After This Custom Website</h2>
          </div>
          <div className="compare-grid">
            <div className="compare-card before">
              <h3>Before (Current Setup)</h3>
              <ul>
                {business.beforeAfter.before.map((item) => (
                  <li key={item}>
                    <XIcon size={15} /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="compare-card after">
              <h3>After (Built by {CREATOR.studio})</h3>
              <ul>
                {business.beforeAfter.after.map((item) => (
                  <li key={item}>
                    <Check size={15} /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="reviews-section">
          <div className="compare-head">
            <span className="eyebrow-sm">Sample Customer Reviews Layout</span>
            <h2>Loved by {business.city} Clients</h2>
          </div>
          <div className="reviews-grid">
            {business.sampleReviews.map((rev) => (
              <div className="review-card" key={rev.author}>
                <div className="stars" aria-label="5 stars">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={14} fill="currentColor" />
                  ))}
                </div>
                <p>“{rev.text}”</p>
                <div className="review-meta">
                  <strong>{rev.author}</strong> • <span>{rev.tag}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="faq-section">
          <div className="compare-head">
            <span className="eyebrow-sm">Client Guide</span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <div className="faq-list">
            {business.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div className="faq-item" key={faq.q}>
                  <button
                    type="button"
                    className="faq-q"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      style={{
                        transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                        transition: "transform 0.2s ease",
                      }}
                    />
                  </button>
                  {isOpen && <p className="faq-a">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <h4>Visit Store</h4>
              <p>
                <strong>{business.name}</strong>
                <br />
                {business.address}
              </p>
              <a
                className="maps-link"
                href={mapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MapPin size={14} /> Open in Google Maps →
              </a>
            </div>
            <div>
              <h4>Hours</h4>
              <p>{business.hours}</p>
            </div>
            <div>
              <h4>Direct Contact</h4>
              <p>
                Phone: <a href={`tel:+${business.phoneRaw}`}>{business.phoneDisplay}</a>
                {business.email && (
                  <>
                    <br />
                    Email: <a href={`mailto:${business.email}`}>{business.email}</a>
                  </>
                )}
                {business.instagram && (
                  <>
                    <br />
                    Instagram:{" "}
                    <a href={business.instagram} target="_blank" rel="noreferrer">
                      {business.instagramHandle || "Follow"}
                    </a>
                  </>
                )}
              </p>
            </div>
          </div>
        </footer>

        <section className="creator-banner">
          <div className="creator-banner-left">
            <MyrovaLogo compact />
            <div>
              <strong>
                Handcrafted by {CREATOR.name} • {CREATOR.studio}
              </strong>
              <p>
                Ready to launch this live with your photos, custom menu &amp;{" "}
                <code>{business.domainIdea}</code> domain?
              </p>
            </div>
          </div>
          <a
            className="creator-cta-btn"
            target="_blank"
            rel="noreferrer"
            href={`https://wa.me/${CREATOR.whatsappRaw}?text=${encodeURIComponent(
              approveWebsiteMsg
            )}`}
          >
            <MessageCircle size={16} /> Launch This with {CREATOR.name}
          </a>
        </section>
      </main>

      {business.mode === "catalog" && (
        <WhatsAppCart business={business} cart={cart} onUpdateQty={updateQty} />
      )}

      <PitchDrawer
        business={business}
        open={pitchOpen}
        onClose={() => setPitchOpen(false)}
      />
    </div>
  );
}
