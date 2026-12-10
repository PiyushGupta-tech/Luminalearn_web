import { useState } from "react";
import { AlumniStories } from "../components/AlumniStories";
import { CourseCatalog } from "../components/CourseCatalog";
import { DisciplineGrid } from "../components/DisciplineGrid";
import { EditorialHero } from "../components/EditorialHero";
import { ExperienceTabs } from "../components/ExperienceTabs";
import { Footer } from "../components/Footer";
import { SiteHeader } from "../components/SiteHeader";
import type { Category } from "../data/courses";

export function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");

  return (
    <>
      <SiteHeader />
      <main>
        <EditorialHero />
        <DisciplineGrid onSelectCategory={setSelectedCategory} />
        <section className="catalog__section">
          <div className="container">
            <CourseCatalog
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              pageSize={15}
            />
          </div>
        </section>
        <ExperienceTabs />
        <AlumniStories />
      </main>
      <Footer />
    </>
  );
}
