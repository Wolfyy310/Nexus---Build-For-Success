import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Plain, fully transparent Vite config — no third-party wrapper.
// Builds to a static `dist/` folder that any static host (Cloudflare Pages,
// Netlify, Vercel, ...) can serve as-is.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    tsconfigPaths: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
    // Keep vendor code in its own chunk so app-code changes don't bust the
    // (larger, more stable) React vendor chunk's browser cache.
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("node_modules") && /react|scheduler/.test(id)) {
            return "vendor";
          }
          return undefined;
        },
      },
    },
  },
  server: {
    port: 5173,
  },
  preview: {
    port: 4173,
  },
});
