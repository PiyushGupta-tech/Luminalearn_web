import { assetUrl } from "../lib/assetUrl";
import { AnimatePresence, motion } from "framer-motion";
import { Award, CheckCircle2, Compass, Layers, ShoppingCart, Sparkles } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { COURSES } from "../data/courses";
import "./ExperienceTabs.css";

const tabs = [
  {
    id: "labs",
    label: "Live Mentor Labs",
    icon: Layers,
    title: "Learn by building production-grade projects, not just watching slides",
    desc: "Every course includes structured hands-on labs, real datasets, code reviews, and monthly interactive Q&A workshops led by active engineers and researchers.",
    points: [
      "Step-by-step guided capstones you can showcase on GitHub & LinkedIn",
      "Small-group live Q&A sessions with senior practitioners",
      "Downloadable study notes, architecture diagrams & cheat sheets",
    ],
    image: assetUrl("/images/learning-dashboard.png"),
  },
  {
    id: "paths",
    label: "Guided Skill Paths",
    icon: Compass,
    title: "Structured roadmaps from foundational concepts to senior mastery",
    desc: "Choose a focused micro-course or follow a complete multi-week career track across AI Engineering, Full-Stack Web, Data Science, Cloud DevOps, or Creative Design.",
    points: [
      `${COURSES.length}+ curated courses spanning Beginner to Advanced levels`,
      "Self-paced lessons with lifetime access and curriculum refreshes",
      "Built-in Learner Portal to track enrollments and wishlisted programs",
    ],
    image: assetUrl("/images/vision-spotlight.png"),
  },
  {
    id: "certs",
    label: "Global Certifications",
    icon: Award,
    title: "Exam-ready preparation for AWS, CompTIA & PMI credentials",
    desc: "Pair your LuminaLearn completion certificate with targeted exam-prep labs, practice tests, and real-world architecture drills.",
    points: [
      "AWS Solutions Architect, Developer & Cloud Practitioner prep",
      "CompTIA A+, Network+, Security+, Linux+ & PenTest+ modules",
      "PMI PMP, CAPM & Agile Project Delivery foundations",
    ],
    image: assetUrl("/images/student-reading.jpg"),
  },
];

export function ExperienceTabs() {
  const [activeId, setActiveId] = useState(tabs[0].id);
  const { addMembership } = useCart();
  const active = tabs.find((t) => t.id === activeId) || tabs[0];

  return (
    <section className="exp-section">
      <div className="container">
        <motion.div
          className="exp-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-eyebrow">THE LUMINALEARN METHOD</p>
          <h2>Designed for deep comprehension and real career outcomes</h2>
        </motion.div>

        <div className="exp-tabs" role="tablist" aria-label="Learning experience features">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`exp-tab${isActive ? " is-active" : ""}`}
                onClick={() => setActiveId(tab.id)}
              >
                {isActive && (
                  <motion.span
                    layoutId="exp-active-pill"
                    className="exp-tab__bg"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  />
                )}
                <span className="exp-tab__label">
                  <Icon size={18} />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            className="exp-panel"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="exp-panel__copy">
              <h3>{active.title}</h3>
              <p>{active.desc}</p>
              <ul>
                {active.points.map((pt) => (
                  <li key={pt}>
                    <CheckCircle2 size={17} />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
              <Link to="/courses" className="btn btn--primary">
                Explore Programs
              </Link>
            </div>
            <div className="exp-panel__media">
              <img src={active.image} alt={active.label} loading="lazy" />
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.div
          className="pass-banner"
          id="pricing"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pass-banner__copy">
            <span className="pass-banner__badge">
              <Sparkles size={14} /> LUMINA PASS · ANNUAL MEMBERSHIP
            </span>
            <h3>Unlock member resources, live workshops &amp; priority mentoring</h3>
            <p>
              Join thousands of ambitious learners with our all-access annual pass — covering study
              guides, monthly live Q&amp;As, and certification prep across all {COURSES.length}+
              courses.
            </p>
          </div>
          <div className="pass-banner__cta">
            <div className="pass-banner__price">
              <strong>₹200</strong>
              <span>/ year · less than ₹17/month</span>
            </div>
            <motion.button
              type="button"
              className="btn btn--gold"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={addMembership}
            >
              <ShoppingCart size={16} /> Subscribe Now
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
