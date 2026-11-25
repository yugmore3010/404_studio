import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";

const CRITICAL_FONT_PREFIXES = [
  "unbounded-latin-300-normal",
  "unbounded-latin-700-normal",
  "inter-latin-400-normal",
  "jetbrains-mono-latin-400-normal",
  "doto-latin-400-normal",
];

function preloadCriticalFontsPlugin(): Plugin {
  return {
    name: "preload-critical-fonts",
    transformIndexHtml: {
      order: "post",
      handler(html, ctx) {
        if (!ctx.bundle) return html;
        const preloadTags = Object.keys(ctx.bundle)
          .filter(
            (fileName) =>
              fileName.endsWith(".woff2") &&
              CRITICAL_FONT_PREFIXES.some((prefix) => fileName.includes(prefix)),
          )
          .map((fileName) => ({
            tag: "link",
            attrs: {
              rel: "preload",
              as: "font",
              type: "font/woff2",
              crossorigin: "",
              href: `/${fileName}`,
            },
            injectTo: "head" as const,
          }));
        return { html, tags: preloadTags };
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), preloadCriticalFontsPlugin()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
