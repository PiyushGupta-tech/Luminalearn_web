import { assetUrl } from "../lib/assetUrl";
import { motion } from "framer-motion";
import { ArrowRight, Award, CheckCircle2, Search, Star, Users } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { COURSES, formatINR } from "../data/courses";
import "./EditorialHero.css";

const quickTopics = ["Generative AI", "Full-Stack", "Data Science", "AWS Cloud", "Python"];

const heroContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const heroItem = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function EditorialHero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const featured = COURSES[0];

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses");
  };

  return (
    <section className="ed-hero">
      <div className="container ed-hero__grid">
        <motion.div
          className="ed-hero__copy"
          variants={heroContainer}
          initial="hidden"
          animate="show"
        >
          <motion.span className="ed-hero__pill" variants={heroItem}>
            <Award size={14} /> Accredited Online Academy · {COURSES.length}+ Programs
          </motion.span>

          <motion.h1 variants={heroItem}>
            Master the skills that define <em>tomorrow&apos;s leaders.</em>
          </motion.h1>

          <motion.p className="ed-hero__lead" variants={heroItem}>
            Structured, mentor-guided programs across AI, software engineering, cloud architecture,
            data science, creative studio arts, and pure sciences — built for measurable career
            growth.
          </motion.p>

          <motion.form className="ed-hero__search" onSubmit={onSearch} role="search" variants={heroItem}>
            <Search size={18} className="ed-hero__search-icon" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search ${COURSES.length}+ courses by skill, tool, or role...`}
              aria-label="Search courses"
            />
            <motion.button
              type="submit"
              className="btn btn--primary"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              Search
            </motion.button>
          </motion.form>

          <motion.div className="ed-hero__tags" variants={heroItem}>
            <span>Popular:</span>
            {quickTopics.map((topic) => (
              <motion.button
                key={topic}
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => navigate(`/courses?q=${encodeURIComponent(topic)}`)}
              >
                {topic}
              </motion.button>
            ))}
          </motion.div>

          <motion.div className="ed-hero__trust" variants={heroItem}>
            <div>
              <CheckCircle2 size={16} /> Lifetime course access
            </div>
            <div>
              <CheckCircle2 size={16} /> Verified digital certificates
            </div>
            <div>
              <CheckCircle2 size={16} /> Lumina Pass from ₹200/yr
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="ed-hero__bento"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="bento-photo"
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
          >
            <img src={assetUrl("/images/adult-education.jpg")} alt="Learner working on a capstone project" />
            <motion.div
              className="bento-photo__badge"
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <Users size={16} />
              <div>
                <strong>50,000+</strong>
                <span>Active Graduates</span>
              </div>
            </motion.div>
          </motion.div>

          <div className="bento-stack">
            <motion.div
              className="bento-stat"
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
            >
              <div className="bento-stat__stars">
                <Star size={16} fill="currentColor" />
                <span>4.9 / 5.0</span>
              </div>
              <strong>94% Career Impact</strong>
              <p>Learners report promotions, new roles, or shipped portfolios within 6 months.</p>
            </motion.div>

            <motion.div
              whileHover={{ y: -4, scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              transition={{ type: "spring", stiffness: 280, damping: 22 }}
              style={{ flex: 1, display: "flex" }}
            >
              <Link to={`/course/${featured.id}`} className="bento-feature">
                <span className="bento-feature__tag">TRENDING PROGRAM</span>
                <h3>{featured.title}</h3>
                <p>
                  {featured.duration || `${featured.hours}h`} · {featured.learners} learners
                </p>
                <div className="bento-feature__foot">
                  <strong>{formatINR(featured.price)}</strong>
                  <span>
                    View syllabus <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
