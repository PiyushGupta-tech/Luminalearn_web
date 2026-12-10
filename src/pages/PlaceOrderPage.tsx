import {
  CheckCircle2,
  CreditCard,
  Lock,
  Minus,
  Plus,
  Shield,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { PageShell } from "../components/PageShell";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { formatINR } from "../data/courses";
import "./PlaceOrderPage.css";

export function PlaceOrderPage() {
  const { user } = useAuth();
  const { items, subtotal, count, removeItem, updateQty, placeOrder, lastOrder, openCart } =
    useCart();

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!items.length) {
      setError("Your enrollment bag is empty. Add a program first.");
      return;
    }
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError("Please fill in your name, email, and phone number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (!/^[0-9+\-\s]{8,15}$/.test(phone)) {
      setError("Enter a valid phone number.");
      return;
    }
    const order = placeOrder({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    setOrderId(order.id);
    setPlaced(true);
    setError("");
  };

  if (placed) {
    return (
      <PageShell
        eyebrow="Enrollment Confirmed"
        title="Welcome to LuminaLearn Academy"
        lead="Your enrollment is active and your programs are ready inside your Learner Portal."
      >
        <div className="place__success">
          <div className="place__success-icon">
            <CheckCircle2 size={44} />
          </div>
          <h2>You&apos;re enrolled!</h2>
          <p>
            Thank you{lastOrder?.name ? `, ${lastOrder.name}` : ""}. Confirmation sent to{" "}
            <strong>{lastOrder?.email}</strong>.
          </p>
          <p className="place__order-id">Reference · {orderId || lastOrder?.id}</p>
          <div className="place__success-actions">
            <Link to="/dashboard" className="btn btn--primary">
              Open Learner Portal
            </Link>
            <Link to="/courses" className="btn btn--outline">
              Browse more programs
            </Link>
          </div>
        </div>
      </PageShell>
    );
  }

  return (
    <PageShell
      eyebrow="Secure Enrollment"
      title="Complete your enrollment"
      lead="Review your selected programs and confirm your learner details for instant portal access."
    >
      <div className="place__trust">
        <span>
          <Lock size={14} /> Encrypted checkout
        </span>
        <span>
          <Shield size={14} /> Privacy-first
        </span>
        <span>
          <CreditCard size={14} /> Instant access
        </span>
      </div>

      {!items.length ? (
        <div className="place__empty">
          <ShoppingBag size={40} />
          <h2>Your enrollment bag is empty</h2>
          <p>Choose a program or Lumina Pass membership to proceed.</p>
          <div className="place__success-actions">
            <Link to="/courses" className="btn btn--primary">
              Browse programs
            </Link>
            <button type="button" className="btn btn--outline" onClick={openCart}>
              Open bag
            </button>
          </div>
        </div>
      ) : (
        <div className="place__layout">
          <form className="place__card" onSubmit={onSubmit}>
            <h2>Learner details</h2>
            <p className="place__hint">Used for portal access and enrollment receipts.</p>

            <label>
              Full name
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                autoComplete="name"
              />
            </label>
            <label>
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@email.com"
                autoComplete="email"
              />
            </label>
            <label>
              Phone
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                autoComplete="tel"
              />
            </label>
            <label>
              Note <span>(optional)</span>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Learning goals or company billing info..."
                rows={3}
              />
            </label>

            {error && <p className="place__error">{error}</p>}

            <button type="submit" className="btn btn--primary place__submit">
              Confirm &amp; enroll · {formatINR(subtotal)}
            </button>
          </form>

          <aside className="place__card">
            <div className="place__summary-head">
              <h2>Order summary</h2>
              <span>
                {count} item{count === 1 ? "" : "s"}
              </span>
            </div>

            <ul className="place__items">
              {items.map((item) => (
                <li key={item.id}>
                  <div>
                    <strong>{item.title}</strong>
                    <small>
                      {item.kind === "membership" ? "Annual Pass" : item.category} ·{" "}
                      {formatINR(item.price)}
                    </small>
                  </div>
                  <div className="place__item-right">
                    {item.kind === "course" && (
                      <div className="cart-qty">
                        <button
                          type="button"
                          aria-label="Decrease"
                          onClick={() => updateQty(item.id, item.qty - 1)}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{item.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase"
                          onClick={() => updateQty(item.id, item.qty + 1)}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    )}
                    <button
                      type="button"
                      className="cart-icon-btn"
                      aria-label={`Remove ${item.title}`}
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="place__totals">
              <div>
                <span>Subtotal</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
              <div>
                <span>Taxes &amp; fees</span>
                <strong>Included</strong>
              </div>
              <div className="place__grand">
                <span>Total due</span>
                <strong>{formatINR(subtotal)}</strong>
              </div>
            </div>
          </aside>
        </div>
      )}
    </PageShell>
  );
}
