import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://sshaik03.github.io/hciproj/
export default defineConfig(({ mode }) => ({
  base: mode === "production" ? "/hciproj/" : "/",
  plugins: [react()],
}));
