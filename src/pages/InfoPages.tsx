import {
  Award,
  BookOpen,
  CheckCircle2,
  Heart,
  ShoppingCart,
  Trash2,
  Trophy,
  Zap,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { PageShell } from "../components/PageShell";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { COMPANY, FAQS } from "../data/company";
import { COURSES, FALLBACK_COURSE_IMAGE, formatINR } from "../data/courses";
import "./InfoPages.css";

export function MembershipPage() {
  const { addMembership } = useCart();

  return (
    <PageShell
      eyebrow="Lumina Pass"
      title="One annual membership. Continuous career growth."
      lead={`Unlock downloadable study guides, monthly mentor workshops, priority admissions support, and certification prep across ${COURSES.length}+ programs for ₹200/year.`}
    >
      <div className="info-card info-card--highlight">
        <div>
          <span className="info-badge">ANNUAL MEMBERSHIP · BEST VALUE</span>
          <h2>₹200 / year</h2>
          <p>Less than ₹17 per month — cancel anytime.</p>
          <ul className="info-list">
            <li>
              <CheckCircle2 size={17} /> Downloadable study notes, cheat sheets &amp; practice tests
            </li>
            <li>
              <CheckCircle2 size={17} /> Monthly live Q&amp;A workshops with industry engineers
            </li>
            <li>
              <CheckCircle2 size={17} /> Priority academic &amp; billing assistance
            </li>
            <li>
              <CheckCircle2 size={17} /> Official Lumina Pass completion credential
            </li>
          </ul>
          <div className="info-actions">
            <button type="button" className="btn btn--gold" onClick={addMembership}>
              <ShoppingCart size={17} /> Subscribe to Lumina Pass
            </button>
            <Link to="/courses" className="btn btn--ghost-light">
              Explore all {COURSES.length} programs
            </Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}

export function WhyUsPage() {
  const pillars = [
    {
      num: "01",
      title: "Practitioner-Built Syllabi",
      desc: "Every course is authored with active engineers, researchers, and creative directors across 9 modern disciplines.",
    },
    {
      num: "02",
      title: "Portfolio-First Projects",
      desc: "Move beyond theory — ship production apps, ML models, cloud architectures, and design portfolios.",
    },
    {
      num: "03",
      title: "Certification Readiness",
      desc: "Structured labs and practice drills aligned with AWS, CompTIA, and PMI exam blueprints.",
    },
    {
      num: "04",
      title: "Transparent & Accessible",
      desc: "From ₹500 focused tracks to comprehensive bootcamps and ₹200/year Lumina Pass — world-class learning for everyone.",
    },
  ];

  return (
    <PageShell
      eyebrow="Why LuminaLearn"
      title="Academic rigor meets real-world execution."
      lead="Discover why over 50,000+ learners choose LuminaLearn Academy to accelerate their careers."
    >
      <div className="info-grid">
        {pillars.map((p) => (
          <article key={p.num} className="info-card">
            <span className="info-badge">{p.num}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </article>
        ))}
      </div>
    </PageShell>
  );
}

export function AboutPage() {
  return (
    <PageShell
      eyebrow="About Academy"
      title="Empowering ambitious learners everywhere."
      lead="Our mission is to make rigorous, mentor-guided education accessible across technology, science, and the humanities."
    >
      <div className="info-grid">
        <article className="info-card">
          <h3>Our Philosophy</h3>
          <p>
            True mastery combines crystal-clear fundamentals with modern tools, real datasets, and
            structured hands-on practice.
          </p>
        </article>
        <article className="info-card">
          <h3>Global Community</h3>
          <p>
            50,000+ graduates across {COURSES.length}+ programs spanning AI, Software Engineering,
            Cloud, Data Science, Creative Arts, and Sciences.
          </p>
        </article>
        <article className="info-card">
          <h3>Admissions &amp; Campus Office</h3>
          <p>{COMPANY.legalName}</p>
          <p>{COMPANY.address}</p>
          <p>
            Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> · Phone:{" "}
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </p>
        </article>
      </div>
    </PageShell>
  );
}

export function FaqPage() {
  return (
    <PageShell
      eyebrow="Admissions FAQ"
      title="Frequently Asked Questions"
      lead="Everything you need to know about enrolling, Lumina Pass, certificates, and learner support."
    >
      <div className="faq-stack">
        {FAQS.map((item, idx) => (
          <details key={item.q} className="faq-box" open={idx === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </PageShell>
  );
}

export function WishlistPage() {
  const { courses, remove, clear } = useWishlist();
  const { addCourse, buyNow } = useCart();
  const navigate = useNavigate();

  return (
    <PageShell
      eyebrow="Saved Programs"
      title="Your Shortlist"
      lead="Compare your favorite programs and enroll whenever you're ready."
    >
      {courses.length === 0 ? (
        <div className="info-card info-empty">
          <Heart size={36} />
          <h3>No saved programs yet</h3>
          <p>Click the heart icon on any course card to save it to your shortlist.</p>
          <Link to="/courses" className="btn btn--primary">
            Explore {COURSES.length} programs
          </Link>
        </div>
      ) : (
        <>
          <div className="wishlist-bar">
            <span>
              {courses.length} saved program{courses.length === 1 ? "" : "s"}
            </span>
            <button type="button" className="btn btn--outline" onClick={clear}>
              Clear shortlist
            </button>
          </div>
          <div className="info-grid">
            {courses.map((c) => (
              <article key={c.id} className="info-card wish-card">
                <img
                  src={c.image}
                  alt={c.title}
                  onError={(e) => {
                    const t = e.currentTarget;
                    if (t.src !== FALLBACK_COURSE_IMAGE) t.src = FALLBACK_COURSE_IMAGE;
                  }}
                />
                <span className="info-badge">{c.category}</span>
                <Link to={`/course/${c.id}`}>
                  <h3>{c.title}</h3>
                </Link>
                <p className="wish-price">{formatINR(c.price)}</p>
                <div className="info-actions">
                  <button
                    type="button"
                    className="btn btn--primary"
                    onClick={() => {
                      buyNow(c);
                      navigate("/place-order");
                    }}
                  >
                    <Zap size={15} /> Enroll
                  </button>
                  <button type="button" className="btn btn--outline" onClick={() => addCourse(c)}>
                    <ShoppingCart size={15} /> Add
                  </button>
                  <button
                    type="button"
                    className="cart-icon-btn"
                    onClick={() => remove(c.id)}
                    aria-label="Remove from shortlist"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </PageShell>
  );
}

export function DashboardPage() {
  const { user } = useAuth();
  const { orders } = useCart();
  const { count: wishCount } = useWishlist();

  const totalEnrolled = orders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0),
    0,
  );

  return (
    <PageShell
      eyebrow="Learner Portal"
      title={user ? `Welcome back, ${user.name}` : "Your Learner Portal"}
      lead="Manage your enrolled programs, saved shortlist, and learning milestones."
    >
      <div className="hub-stats">
        <article className="info-card">
          <BookOpen size={22} className="hub-icon" />
          <strong>{totalEnrolled}</strong>
          <span>Enrolled Programs</span>
        </article>
        <article className="info-card">
          <Heart size={22} className="hub-icon" />
          <strong>{wishCount}</strong>
          <span>Saved in Shortlist</span>
        </article>
        <article className="info-card">
          <Trophy size={22} className="hub-icon" />
          <strong>92%</strong>
          <span>Completion Score</span>
        </article>
        <article className="info-card">
          <Award size={22} className="hub-icon" />
          <strong>Active</strong>
          <span>Certificate Eligibility</span>
        </article>
      </div>

      <section className="hub-section">
        <h2>Enrolled Orders</h2>
        {orders.length === 0 ? (
          <div className="info-card info-empty">
            <p>
              You haven&apos;t enrolled in a program yet. Browse all {COURSES.length}+ courses to
              begin!
            </p>
            <Link to="/courses" className="btn btn--primary">
              Browse Programs
            </Link>
          </div>
        ) : (
          <div className="info-grid">
            {orders.map((order) => (
              <article key={order.id} className="info-card">
                <span className="info-badge">REFERENCE {order.id}</span>
                <h3>{formatINR(order.total)}</h3>
                <p>Enrolled on {new Date(order.createdAt).toLocaleDateString("en-IN")}</p>
                <ul className="info-list">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <CheckCircle2 size={15} />
                      <span>
                        {item.title} × {item.qty}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PageShell
      eyebrow="Legal"
      title="Privacy Policy"
      lead={`How ${COMPANY.legalName} handles and protects learner information.`}
    >
      <div className="info-card">
        <h3>1. Information We Collect</h3>
        <p>
          We collect only the details you provide during registration or enrollment (name, email,
          phone number, and selected courses) to deliver portal access and receipts.
        </p>
        <h3 style={{ marginTop: "1.5rem" }}>2. Security &amp; Local Preferences</h3>
        <p>
          Your enrollment bag, shortlist, and session state are stored locally in your browser for
          speed and privacy. We never sell learner data to third parties.
        </p>
        <h3 style={{ marginTop: "1.5rem" }}>3. Contact Admissions</h3>
        <p>
          Questions regarding privacy? Write to us at{" "}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
        </p>
      </div>
    </PageShell>
  );
}
