import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  css: {
    postcss: "./postcss.config.js",
  },
  plugins: [
    react(), // Поддержка React
    tailwindcss(), // Поддержка Tailwind CSS
  ],
});
