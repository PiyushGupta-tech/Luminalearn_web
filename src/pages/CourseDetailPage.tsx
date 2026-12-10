import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Heart,
  ShoppingCart,
  Star,
  Users,
  Zap,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { PageShell } from "../components/PageShell";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { COURSES, FALLBACK_COURSE_IMAGE, formatINR, getCourseById } from "../data/courses";
import "./CourseDetailPage.css";

export function CourseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addCourse, buyNow } = useCart();
  const { isSaved, toggle } = useWishlist();

  const course = id ? getCourseById(id) : undefined;

  if (!course) {
    return (
      <PageShell
        eyebrow="Not Found"
        title="Course not found"
        lead="The course you're looking for may have moved. Browse all available programs below."
      >
        <Link to="/courses" className="btn btn--primary">
          Browse all courses
        </Link>
      </PageShell>
    );
  }

  const saved = isSaved(course.id);
  const related = COURSES.filter((c) => c.category === course.category && c.id !== course.id).slice(
    0,
    3,
  );

  const modules = [
    `Foundations & Core Architecture of ${course.category}`,
    `Hands-on Labs & Guided Projects for ${course.title}`,
    "Real-World Production Workflows, Testing & Best Practices",
    "Capstone Project, Portfolio Review & Completion Certificate",
  ];

  const handleBuy = () => {
    buyNow(course);
    navigate("/place-order");
  };

  return (
    <PageShell eyebrow={course.category} title={course.title} lead={course.description}>
      <button type="button" className="detail__back" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} /> Back to catalog
      </button>

      <div className="detail__grid">
        <div className="detail__main">
          <div className="detail__media">
            <img
              src={course.image}
              alt={course.title}
              onError={(e) => {
                const target = e.currentTarget;
                if (target.src !== FALLBACK_COURSE_IMAGE) target.src = FALLBACK_COURSE_IMAGE;
              }}
            />
          </div>

          <div className="detail__stats">
            <div>
              <Star size={16} />
              <strong>{course.rating}</strong>
              <span>({course.ratingsCount} ratings)</span>
            </div>
            <div>
              <Clock size={16} />
              <strong>{course.duration || `${course.hours} hours`}</strong>
              <span>Self-paced + live Q&amp;A</span>
            </div>
            <div>
              <Users size={16} />
              <strong>{course.learners}</strong>
              <span>Enrolled learners</span>
            </div>
            <div>
              <Award size={16} />
              <strong>{course.level}</strong>
              <span>Certificate included</span>
            </div>
          </div>

          <section className="detail__section">
            <h2>What you&apos;ll master</h2>
            <ul className="detail__list">
              {modules.map((m) => (
                <li key={m}>
                  <CheckCircle2 size={18} />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="detail__section">
            <h2>Skills &amp; Topics Covered</h2>
            <div className="detail__tags">
              {course.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
              <span>{course.category}</span>
              <span>Capstone Project</span>
              <span>Lifetime Access</span>
            </div>
          </section>
        </div>

        <aside className="detail__card">
          <span className="detail__badge">{course.level} Track</span>
          <div className="detail__price">
            <strong>{formatINR(course.price)}</strong>
            {course.originalPrice && <s>{formatINR(course.originalPrice)}</s>}
          </div>
          <p className="detail__note">One-time enrollment · Lifetime access · Certificate included</p>

          <div className="detail__cta">
            <button type="button" className="btn btn--primary" onClick={handleBuy}>
              <Zap size={17} /> Enroll now
            </button>
            <button type="button" className="btn btn--outline" onClick={() => addCourse(course)}>
              <ShoppingCart size={17} /> Add to bag
            </button>
            <button
              type="button"
              className={`detail__wish${saved ? " is-on" : ""}`}
              onClick={() => toggle(course)}
            >
              <Heart size={16} fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved in wishlist" : "Save to wishlist"}
            </button>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="detail__related">
          <h2>More in {course.category}</h2>
          <div className="detail__related-grid">
            {related.map((r) => (
              <Link key={r.id} to={`/course/${r.id}`} className="detail__related-card">
                <img
                  src={r.image}
                  alt={r.title}
                  loading="lazy"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src !== FALLBACK_COURSE_IMAGE) target.src = FALLBACK_COURSE_IMAGE;
                  }}
                />
                <div>
                  <strong>{r.title}</strong>
                  <span>{formatINR(r.price)}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
