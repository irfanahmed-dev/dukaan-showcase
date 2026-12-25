import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Phone, Share2, MessageSquareText } from "lucide-react";
import { toast } from "sonner";
import { BUSINESSES } from "@/data/businesses";
import WhatsAppCart from "@/components/WhatsAppCart";
import PitchDrawer from "@/components/PitchDrawer";

/** Interactive standalone-style business demo page rendered dynamically per business slug. */
export default function DemoPage() {
  const { slug } = useParams();
  const business = BUSINESSES.find((b) => b.slug === slug) || BUSINESSES[0];

  const [activeCat, setActiveCat] = useState("All");
  const [searchItem, setSearchItem] = useState("");
  const [cart, setCart] = useState({});
  const [pitchOpen, setPitchOpen] = useState(false);

  // Booking state for Salon & Diagnostics demos
  const [bkService, setBkService] = useState(
    `${business.items[0].name} (₹${business.items[0].price})`
  );
  const [bkDate, setBkDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [bkTime, setBkTime] = useState("Morning (10 AM – 1 PM)");
  const [bkName, setBkName] = useState("");
  const [bkPhone, setBkPhone] = useState("");
  const [bkNotes, setBkNotes] = useState("");

  useEffect(() => {
    setActiveCat("All");
    setSearchItem("");
    setCart({});
    setPitchOpen(false);
    setBkService(`${business.items[0].name} (₹${business.items[0].price})`);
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
    setBkService(`${item.name} (₹${item.price})`);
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
      toast.success("Demo link copied! Ready to share on WhatsApp.");
    } catch {
      toast.info("Copy URL from your browser address bar.");
    }
  };

  const primaryPhone = business.phoneDisplay.split("/")[0].trim();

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
        <div className="demo-topbar-left">
          <Link className="demo-back" to="/">
            <ArrowLeft size={14} /> All 5 Demos
          </Link>
          <span>
            <strong>DEMO PREVIEW</strong> for {business.name} ({business.city})
          </span>
        </div>
        <div className="demo-topbar-actions">
          <button type="button" className="mini-btn" onClick={copyShareUrl}>
            <Share2 size={13} /> Share Link
          </button>
          <button
            type="button"
            className="mini-btn accent"
            onClick={() => setPitchOpen(true)}
          >
            <MessageSquareText size={13} /> Call Pitch Notes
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

      <section className="site-hero">
        <div className="site-hero-inner">
          <div>
            <span className="hero-chip">{business.heroBadge}</span>
            <h1>{business.name}</h1>
            <p>{business.tagline}</p>
            <div className="hero-btns">
              <a className="hero-btn-main" href="#catalog">
                {business.ctaLabel}
              </a>
              <a className="hero-btn-alt" href={`tel:+${business.phoneRaw}`}>
                Call Shop Directly
              </a>
            </div>
          </div>
          <div className="hero-glass">
            <div className="glass-row">
              <span>Direct Ordering / Booking</span>
              <strong>WhatsApp Ready</strong>
            </div>
            <div className="glass-row">
              <span>Aggregator Fee</span>
              <strong>₹0 (0%)</strong>
            </div>
            <div className="glass-row">
              <span>Timings</span>
              <strong>{business.hours}</strong>
            </div>
            <div className="glass-row">
              <span>Phone</span>
              <strong>{primaryPhone}</strong>
            </div>
          </div>
        </div>
      </section>

      <main className="site-main">
        <section className="highlights-grid">
          {business.highlights.map((h) => (
            <div className="hl-card" key={h.title}>
              <div className="hl-icon">✓</div>
              <h3>{h.title}</h3>
              <p>{h.desc}</p>
            </div>
          ))}
        </section>

        <section id="catalog">
          <div className="catalog-head">
            <div>
              <span className="eyebrow-sm">Sample Interactive Catalog</span>
              <h2>{business.itemsHeading}</h2>
            </div>
            <div className="catalog-tools">
              <input
                type="search"
                placeholder="Filter items..."
                value={searchItem}
                onChange={(e) => setSearchItem(e.target.value)}
                style={{
                  padding: "7px 12px",
                  borderRadius: "999px",
                  border: "1px solid rgba(0,0,0,0.14)",
                  fontSize: "13px",
                  background: "#fff",
                }}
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
            {filteredItems.map((item) => {
              const idx = business.items.indexOf(item);
              const qty = cart[idx] || 0;
              return (
                <article className="item-card" key={item.name}>
                  <div className="item-top">
                    <span className="item-cat">{item.category}</span>
                    {item.badge && <span className="item-badge">{item.badge}</span>}
                  </div>
                  <h3>{item.name}</h3>
                  <p className="item-desc">{item.desc}</p>
                  <div className="item-foot">
                    <div>
                      <div className="price">₹{item.price.toLocaleString("en-IN")}</div>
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
                </article>
              );
            })}
          </div>
        </section>

        {business.mode === "booking" && (
          <section id="booking-section" className="booking-panel">
            <span className="eyebrow-sm">Instant WhatsApp Slot</span>
            <h2>Book Your Visit at {business.name}</h2>
            <p style={{ fontSize: "14px", color: "var(--muted)", marginTop: "4px" }}>
              Confirm your preferred slot directly on WhatsApp — zero app login required.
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
                    <option key={it.name} value={`${it.name} (₹${it.price})`}>
                      {it.name} — ₹{it.price.toLocaleString("en-IN")}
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
                    <option>Morning (10 AM – 1 PM)</option>
                    <option>Afternoon (1 PM – 5 PM)</option>
                    <option>Evening (5 PM – 8:30 PM)</option>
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
                  placeholder="Home visit address or preference"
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

        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <h4>Visit Store</h4>
              <p>
                <strong>{business.name}</strong>
                <br />
                {business.address}
              </p>
            </div>
            <div>
              <h4>Hours</h4>
              <p>{business.hours}</p>
            </div>
            <div>
              <h4>Direct Contact</h4>
              <p>
                Phone: <a href={`tel:+${business.phoneRaw}`}>{business.phoneDisplay}</a>
                <br />
                Email: <a href={`mailto:${business.email}`}>{business.email}</a>
              </p>
            </div>
          </div>
        </footer>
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
