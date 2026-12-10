import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { COMPANY } from "../data/company";
import { COURSES } from "../data/courses";
import { BrandLogo } from "./BrandLogo";
import "./Footer.css";

export function Footer() {
  const { openCart } = useCart();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <BrandLogo variant="dark" />
          <p>
            {COMPANY.tagline} Explore {COURSES.length}+ mentor-led courses across technology,
            science, design, and humanities.
          </p>
          <address>{COMPANY.address}</address>
        </div>

        <div className="footer__cols">
          <div>
            <h4>Academics</h4>
            <Link to="/courses">All {COURSES.length} Programs</Link>
            <Link to="/membership">Lumina Pass (₹200/yr)</Link>
            <Link to="/dashboard">Learner Portal</Link>
            <Link to="/wishlist">Saved Courses</Link>
          </div>
          <div>
            <h4>Institution</h4>
            <Link to="/about">About Academy</Link>
            <Link to="/why-us">Why LuminaLearn</Link>
            <Link to="/faq">Admissions FAQ</Link>
            <Link to="/privacy">Privacy Policy</Link>
          </div>
          <div>
            <h4>Admissions Desk</h4>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <button type="button" className="footer__cart-btn" onClick={openCart}>
              View Enrollment Bag
            </button>
          </div>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
        </p>
        <Link to="/privacy">Privacy &amp; Terms</Link>
      </div>
    </footer>
  );
}
