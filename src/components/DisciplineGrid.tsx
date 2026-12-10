import { motion } from "framer-motion";
import {
  Atom,
  BarChart3,
  BookMarked,
  BrainCircuit,
  Calculator,
  CloudCog,
  Code2,
  Globe2,
  Palette,
} from "lucide-react";
import { COURSES, type Category } from "../data/courses";
import "./DisciplineGrid.css";

const disciplines: { name: Exclude<Category, "All">; icon: typeof BrainCircuit; subtitle: string }[] =
  [
    { name: "AI & ML", icon: BrainCircuit, subtitle: "LLMs, Agents & Deep Learning" },
    { name: "Web Development", icon: Code2, subtitle: "React, Next.js & Full-Stack" },
    { name: "Data Science", icon: BarChart3, subtitle: "Python, Spark, BI & MLOps" },
    { name: "Cloud & DevOps", icon: CloudCog, subtitle: "AWS, Azure, Docker & K8s" },
    { name: "Music & Creative", icon: Palette, subtitle: "UX/UI, Studio & Illustration" },
    { name: "Social Sciences", icon: Globe2, subtitle: "Economics, Psychology & Policy" },
    { name: "Pure Sciences", icon: Atom, subtitle: "Physics, Quantum & Biotech" },
    { name: "Mathematics", icon: Calculator, subtitle: "Calculus, Linear Algebra & Stats" },
    { name: "Liberal Arts", icon: BookMarked, subtitle: "Writing, Logic & Marketing" },
  ];

type Props = {
  onSelectCategory: (cat: Category) => void;
};

export function DisciplineGrid({ onSelectCategory }: Props) {
  const counts = COURSES.reduce<Record<string, number>>((acc, c) => {
    acc[c.category] = (acc[c.category] || 0) + 1;
    return acc;
  }, {});

  return (
    <section className="disciplines" aria-labelledby="disciplines-heading">
      <div className="container">
        <motion.div
          className="disciplines__head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <div>
            <p className="section-eyebrow">ACADEMIC SCHOOLS</p>
            <h2 id="disciplines-heading">Explore 9 specialized disciplines</h2>
          </div>
          <p className="disciplines__sub">
            Click any school to jump straight into its curated catalog of courses.
          </p>
        </motion.div>

        <div className="disciplines__grid">
          {disciplines.map((d, idx) => {
            const Icon = d.icon;
            return (
              <motion.button
                key={d.name}
                type="button"
                className="discipline-tile"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  onSelectCategory(d.name);
                  document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className="discipline-tile__icon" aria-hidden="true">
                  <Icon size={20} />
                </span>
                <div className="discipline-tile__body">
                  <strong>{d.name}</strong>
                  <small>{d.subtitle}</small>
                </div>
                <span className="discipline-tile__count">{counts[d.name] || 0}</span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
