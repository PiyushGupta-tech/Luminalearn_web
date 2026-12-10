import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCourseById, type Course } from "../data/courses";

type WishlistContextValue = {
  ids: string[];
  count: number;
  courses: Course[];
  isSaved: (id: string) => boolean;
  toggle: (course: Course) => void;
  remove: (id: string) => void;
  clear: () => void;
};

const WishlistContext = createContext<WishlistContextValue | null>(null);
const STORAGE_KEY = "edunova-wishlist-v1";

function loadIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as string[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() =>
    typeof window === "undefined" ? [] : loadIds(),
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const toggle = useCallback((course: Course) => {
    setIds((prev) =>
      prev.includes(course.id) ? prev.filter((id) => id !== course.id) : [...prev, course.id],
    );
  }, []);

  const remove = useCallback((id: string) => {
    setIds((prev) => prev.filter((x) => x !== id));
  }, []);

  const clear = useCallback(() => setIds([]), []);

  const value = useMemo<WishlistContextValue>(() => {
    const courses = ids
      .map((id) => getCourseById(id))
      .filter((c): c is Course => Boolean(c));
    return {
      ids,
      count: ids.length,
      courses,
      isSaved: (id: string) => ids.includes(id),
      toggle,
      remove,
      clear,
    };
  }, [ids, toggle, remove, clear]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
