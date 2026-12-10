import { motion, useScroll, useSpring } from "framer-motion";
import { BookOpen, Heart, Menu, ShoppingBag, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { BrandLogo } from "./BrandLogo";
import "./SiteHeader.css";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Programs" },
  { to: "/membership", label: "Lumina Pass" },
  { to: "/why-us", label: "Why Us" },
  { to: "/about", label: "About" },
  { to: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  const { pathname } = useLocation();
  const { openCart, count } = useCart();
  const { count: wishCount } = useWishlist();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <BrandLogo variant="light" />

        <nav className="site-header__nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`site-header__link${pathname === item.to ? " is-active" : ""}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="site-header__actions">
          <Link
            to="/dashboard"
            className="site-header__icon-btn"
            title="Learner Portal"
            aria-label="Learner Portal"
          >
            <BookOpen size={18} />
          </Link>
          <Link
            to="/wishlist"
            className="site-header__icon-btn"
            title="Saved Courses"
            aria-label="Saved Courses"
          >
            <Heart size={18} />
            {wishCount > 0 && <span className="site-header__badge">{wishCount}</span>}
          </Link>
          <button
            type="button"
            className="site-header__icon-btn"
            onClick={openCart}
            title="Enrollment Bag"
            aria-label="Open cart"
          >
            <ShoppingBag size={18} />
            {count > 0 && <span className="site-header__badge">{count}</span>}
          </button>

          {user ? (
            <div className="site-header__user">
              <span>{user.name.split(" ")[0]}</span>
              <button type="button" className="btn btn--outline site-header__sm-btn" onClick={logout}>
                Sign out
              </button>
            </div>
          ) : (
            <div className="site-header__auth">
              <Link to="/login" className="site-header__login">
                Sign in
              </Link>
              <Link to="/login?mode=signup" className="btn btn--primary site-header__sm-btn">
                Get Started
              </Link>
            </div>
          )}

          <button
            type="button"
            className="site-header__menu-btn"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <motion.div className="site-header__progress" style={{ scaleX }} aria-hidden="true" />

      {mobileOpen && (
        <div className="site-header__mobile">
          <div className="container site-header__mobile-inner">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={pathname === item.to ? "is-active" : ""}
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
              Learner Portal
            </Link>
            {!user && (
              <Link to="/login" onClick={() => setMobileOpen(false)}>
                Sign in / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
