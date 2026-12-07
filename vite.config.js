import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/crius-life-website/",
  plugins: [react()],
  build: { rollupOptions: { input: "source-index.html" } },
});
