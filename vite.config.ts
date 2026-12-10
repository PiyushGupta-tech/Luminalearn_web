import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves this repo at /Luminalearn_web/. The deploy workflow sets
// GITHUB_PAGES=true; local dev and builds keep the root base.
const base = process.env.GITHUB_PAGES === "true" ? "/Luminalearn_web/" : "/";

export default defineConfig({
  base,
  plugins: [react()],
});
