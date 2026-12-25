import { useState } from "react";
import { ShoppingBag, X } from "lucide-react";

/** Reusable bottom cart bar + WhatsApp order drawer for catalog businesses. */
export default function WhatsAppCart({ business, cart, onUpdateQty }) {
  const [open, setOpen] = useState(false);
  const [custName, setCustName] = useState("");
  const [custAddress, setCustAddress] = useState("");

  const entries = Object.entries(cart)
    .map(([idx, qty]) => ({ item: business.items[Number(idx)], qty }))
    .filter((entry) => entry.item && entry.qty > 0);

  const count = entries.reduce((sum, e) => sum + e.qty, 0);
  const total = entries.reduce((sum, e) => sum + e.item.price * e.qty, 0);

  if (count === 0) return null;

  const submitOrder = (e) => {
    e.preventDefault();
    const lines = [
      `Hello ${business.name}, New Order from Website Demo:`,
      ...entries.map(
        ({ item, qty }) => `• ${item.name} x${qty} — ₹${item.price * qty}`
      ),
      `Total: ₹${total.toLocaleString("en-IN")}`,
      `Customer: ${custName.trim()}`,
      `Address/Mode: ${custAddress.trim()}`,
    ];
    window.open(
      `https://wa.me/${business.phoneRaw}?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank"
    );
  };

  return (
    <>
      <button type="button" className="cart-bar" onClick={() => setOpen(true)}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ShoppingBag size={18} />
          <strong>
            {count} item{count === 1 ? "" : "s"}
          </strong>
          <span style={{ opacity: 0.9 }}>₹{total.toLocaleString("en-IN")}</span>
        </div>
        <span style={{ fontWeight: 700, fontSize: "13.5px", color: "#fde68a" }}>
          Review &amp; Order on WhatsApp →
        </span>
      </button>

      {open && (
        <div
          className="drawer-backdrop"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="drawer-panel">
            <div className="drawer-head">
              <h3>Your Order Basket</h3>
              <button className="icon-close" onClick={() => setOpen(false)} aria-label="Close basket">
                <X size={18} />
              </button>
            </div>

            <div style={{ display: "grid", gap: "10px" }}>
              {entries.map(({ item, qty }) => {
                const idx = business.items.indexOf(item);
                return (
                  <div className="drawer-item" key={item.name}>
                    <div>
                      <strong>{item.name}</strong>
                      <div style={{ fontSize: "12px", color: "#64748b" }}>
                        ₹{item.price.toLocaleString("en-IN")} × {qty}
                      </div>
                    </div>
                    <div className="qty-pill">
                      <button type="button" onClick={() => onUpdateQty(idx, -1)}>
                        -
                      </button>
                      <strong>{qty}</strong>
                      <button type="button" onClick={() => onUpdateQty(idx, 1)}>
                        +
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "17px" }}>
              <span>Estimated Total</span>
              <strong>₹{total.toLocaleString("en-IN")}</strong>
            </div>

            <form className="drawer-form" onSubmit={submitOrder}>
              <input
                type="text"
                placeholder="Your Full Name"
                value={custName}
                onChange={(e) => setCustName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Delivery Address or 'Store Pickup'"
                value={custAddress}
                onChange={(e) => setCustAddress(e.target.value)}
                required
              />
              <button type="submit" className="submit-wa">
                Send Order to {business.name} on WhatsApp →
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
