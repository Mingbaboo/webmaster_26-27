import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

export default defineConfig({
  plugins: [react()],
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        concepts: resolve(__dirname, "concepts.html"),
        tools: resolve(__dirname, "tools.html"),
        ethics: resolve(__dirname, "ethics.html"),
        profile: resolve(__dirname, "profile.html"),
        references: resolve(__dirname, "references.html")
      }
    }
  }
});