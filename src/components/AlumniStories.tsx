import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { FAQS } from "../data/company";
import "./AlumniStories.css";

const stories = [
  {
    quote:
      "The Generative AI & ML Engineer program demystified transformer architectures and deployment pipelines. Within six weeks of finishing, I led my team's first production AI launch.",
    name: "Ananya Deshmukh",
    role: "Senior ML Engineer",
    outcome: "Promoted to AI Lead",
    initials: "AD",
  },
  {
    quote:
      "LuminaLearn's Full-Stack Web & TypeScript tracks gave me the structure I was missing. Building real capstone apps instead of toy tutorials made technical interviews effortless.",
    name: "Vikramaditya Nair",
    role: "Product Engineer",
    outcome: "Hired at FinTech SaaS",
    initials: "VN",
  },
  {
    quote:
      "From Docker and Kubernetes clusters to AWS Solutions Architect labs, every lesson mapped straight to real cloud operations. Worth every rupee.",
    name: "Siddharth Malhotra",
    role: "Cloud Infrastructure Architect",
    outcome: "AWS Certified",
    initials: "SM",
  },
];

export function AlumniStories() {
  return (
    <section className="alumni-section">
      <div className="container">
        <motion.div
          className="alumni-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="section-eyebrow">ALUMNI OUTCOMES</p>
          <h2>Trusted by 50,000+ ambitious learners worldwide</h2>
        </motion.div>

        <div className="alumni-grid">
          {stories.map((s, idx) => (
            <motion.blockquote
              key={s.name}
              className="alumni-card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.1, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -5 }}
            >
              <div className="alumni-card__top">
                <Quote size={20} className="alumni-card__quote" aria-hidden="true" />
                <span className="alumni-card__outcome">{s.outcome}</span>
              </div>
              <p>&ldquo;{s.quote}&rdquo;</p>
              <footer>
                <span className="alumni-card__avatar" aria-hidden="true">
                  {s.initials}
                </span>
                <div>
                  <strong>{s.name}</strong>
                  <small>{s.role}</small>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        <motion.div
          className="home-faq"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div className="home-faq__head">
            <p className="section-eyebrow">ADMISSIONS FAQ</p>
            <h2>Common questions answered</h2>
          </div>
          <div className="home-faq__list">
            {FAQS.slice(0, 4).map((f, i) => (
              <details key={f.q} className="home-faq__item" open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
