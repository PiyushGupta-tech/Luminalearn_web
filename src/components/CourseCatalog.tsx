import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Heart, Search, ShoppingCart, SlidersHorizontal, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import {
  CATEGORIES,
  COURSES,
  FALLBACK_COURSE_IMAGE,
  formatINR,
  type Category,
  type Course,
} from "../data/courses";
import "./CourseCatalog.css";

type Props = {
  initialCategory?: Category;
  selectedCategory?: Category;
  onCategoryChange?: (cat: Category) => void;
  initialQuery?: string;
  pageSize?: number;
};

type SortOption = "featured" | "price-asc" | "price-desc" | "rating";
type LevelFilter = "All" | "Beginner" | "Intermediate" | "Advanced";

export function CourseCatalog({
  initialCategory = "All",
  selectedCategory,
  onCategoryChange,
  initialQuery = "",
  pageSize = 15,
}: Props) {
  const [internalCat, setInternalCat] = useState<Category>(initialCategory);
  const category = selectedCategory ?? internalCat;
  const setCategory = (cat: Category) => {
    setInternalCat(cat);
    onCategoryChange?.(cat);
  };

  const [search, setSearch] = useState(initialQuery);
  const [level, setLevel] = useState<LevelFilter>("All");
  const [sort, setSort] = useState<SortOption>("featured");
  const [visibleCount, setVisibleCount] = useState(pageSize);

  const { addCourse, buyNow } = useCart();
  const { isSaved, toggle } = useWishlist();
  const navigate = useNavigate();

  useEffect(() => {
    setSearch(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    setVisibleCount(pageSize);
  }, [category, search, level, sort, pageSize]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { All: COURSES.length };
    for (const c of COURSES) {
      map[c.category] = (map[c.category] || 0) + 1;
    }
    return map;
  }, []);

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = COURSES.filter((c) => {
      if (category !== "All" && c.category !== category) return false;
      if (level !== "All" && c.level !== level) return false;
      if (q) {
        const hay = `${c.title} ${c.description} ${c.category} ${c.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [category, search, level, sort]);

  const visibleCourses = filteredCourses.slice(0, visibleCount);
  const remaining = filteredCourses.length - visibleCourses.length;

  const handleBuyNow = (course: Course) => {
    buyNow(course);
    navigate("/place-order");
  };

  return (
    <div className="catalog" id="catalog">
      <div className="catalog__head">
        <div>
          <p className="section-eyebrow">COURSE DIRECTORY</p>
          <h2>All {COURSES.length} Academic &amp; Career Programs</h2>
          <p className="catalog__lead">
            Filter by discipline, experience level, or keyword — inspect syllabi, bookmark
            favorites, or enroll right away.
          </p>
        </div>
        <p className="catalog__count">
          Showing <strong>{visibleCourses.length}</strong> of{" "}
          <strong>{filteredCourses.length}</strong> program{filteredCourses.length === 1 ? "" : "s"}
        </p>
      </div>

      <div className="catalog__toolbar">
        <div className="catalog__search">
          <Search size={17} aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by title, tool, or discipline..."
            aria-label="Filter courses"
          />
          {search && (
            <button type="button" className="catalog__clear" onClick={() => setSearch("")}>
              Clear
            </button>
          )}
        </div>

        <div className="catalog__filters">
          <label className="catalog__select-wrap">
            <SlidersHorizontal size={15} aria-hidden="true" />
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as LevelFilter)}
              aria-label="Filter by level"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </label>

          <label className="catalog__select-wrap">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              aria-label="Sort courses"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </label>
        </div>
      </div>

      <div className="catalog__cats" role="tablist" aria-label="Course categories">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={category === cat}
            className={`catalog__cat${category === cat ? " is-active" : ""}`}
            onClick={() => setCategory(cat)}
          >
            {cat}
            <span className="catalog__cat-count">{categoryCounts[cat] || 0}</span>
          </button>
        ))}
      </div>

      {filteredCourses.length === 0 ? (
        <div className="catalog__empty">
          <p>No programs match &ldquo;{search}&rdquo; in {category}.</p>
          <button
            type="button"
            className="btn btn--primary"
            onClick={() => {
              setSearch("");
              setCategory("All");
              setLevel("All");
            }}
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={`${category}-${level}-${sort}`}
              className="catalog__grid"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.24 }}
            >
              {visibleCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  saved={isSaved(course.id)}
                  onToggleWish={() => toggle(course)}
                  onAdd={() => addCourse(course)}
                  onBuy={() => handleBuyNow(course)}
                />
              ))}
            </motion.div>
          </AnimatePresence>

          {remaining > 0 && (
            <div className="catalog__more">
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setVisibleCount((prev) => prev + pageSize)}
              >
                Load {Math.min(remaining, pageSize)} more ({remaining} remaining)
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setVisibleCount(filteredCourses.length)}
              >
                View all {filteredCourses.length} programs
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function CourseCard({
  course,
  saved,
  onToggleWish,
  onAdd,
  onBuy,
}: {
  course: Course;
  saved: boolean;
  onToggleWish: () => void;
  onAdd: () => void;
  onBuy: () => void;
}) {
  return (
    <article className="course-card">
      <div className="course-card__media">
        <Link to={`/course/${course.id}`} className="course-card__media-link">
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== FALLBACK_COURSE_IMAGE) {
                target.src = FALLBACK_COURSE_IMAGE;
              }
            }}
          />
        </Link>
        <span className="course-card__level-pill">{course.level}</span>
        <button
          type="button"
          className={`course-card__wish${saved ? " is-on" : ""}`}
          aria-label={saved ? `Remove ${course.title} from wishlist` : `Save ${course.title}`}
          aria-pressed={saved}
          onClick={onToggleWish}
        >
          <Heart size={15} fill={saved ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="course-card__body">
        <div className="course-card__top">
          <span className="course-card__cat">{course.category}</span>
          <span className="course-card__rating">★ {course.rating}</span>
        </div>

        <Link to={`/course/${course.id}`} className="course-card__title-link">
          <h3>
            {course.title}
            <ArrowUpRight size={15} className="course-card__arrow" aria-hidden="true" />
          </h3>
        </Link>

        <p>{course.description}</p>

        <div className="course-card__meta">
          <span>{course.duration || `${course.hours} hours`}</span>
          <span>·</span>
          <span>{course.learners} learners</span>
        </div>

        <div className="course-card__foot">
          <div className="course-card__price">
            <strong>{formatINR(course.price)}</strong>
            {course.originalPrice && <s>{formatINR(course.originalPrice)}</s>}
          </div>
          <div className="course-card__actions">
            <button type="button" className="c-btn c-btn--outline" onClick={onAdd}>
              <ShoppingCart size={14} /> Add
            </button>
            <button type="button" className="c-btn c-btn--primary" onClick={onBuy}>
              <Zap size={14} /> Enroll
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
