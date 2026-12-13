
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
  },

  plugins: [
    react(),

    mode === "development" && componentTagger(),

    mode === "production" &&
      visualizer({
        filename: "dist/stats.html",
        open: false,
        gzipSize: true,
        brotliSize: true,
      }),
  ].filter(Boolean),

  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

 build: {
  minify: "esbuild",
  cssMinify: true,
  cssCodeSplit: true,
  sourcemap: false,
  reportCompressedSize: true,
  chunkSizeWarningLimit: 600,
  rollupOptions: {
    output: {
      manualChunks(id) {
        if (!id.includes("node_modules")) return;
        if (id.includes("lottie-web")) return "lottie";
        if (id.includes("react-dom") || id.includes("react-router") || id.includes("/react/")) return "react";
        if (id.includes("@radix-ui")) return "radix";
        if (id.includes("framer-motion") || id.includes("motion")) return "motion";
      },
    },
  },
},
}));
