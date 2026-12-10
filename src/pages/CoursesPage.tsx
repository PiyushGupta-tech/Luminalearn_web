import { useSearchParams } from "react-router-dom";
import { CourseCatalog } from "../components/CourseCatalog";
import { PageShell } from "../components/PageShell";
import { COURSES } from "../data/courses";

export function CoursesPage() {
  const [params] = useSearchParams();
  const initialQuery = params.get("q") || "";

  return (
    <PageShell
      eyebrow="Program Directory"
      title={`Explore all ${COURSES.length} programs`}
      lead="Structured courses across AI & ML, Web Development, Data Science, Cloud & DevOps, Creative Studio, Social Sciences, Pure Sciences, Mathematics, and Liberal Arts."
    >
      <CourseCatalog initialQuery={initialQuery} pageSize={24} />
    </PageShell>
  );
}
