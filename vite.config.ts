import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    base: env.VITE_BASE_URL || "/",

    server: {
      host: "::",
      port: 5173, // Aligned with playwright.config.ts baseURL
      hmr: {
        overlay: false,
      },
    },

    plugins: [react(), tailwindcss()],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
      dedupe: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react/jsx-dev-runtime",
      ],
    },

    build: {
      // Target modern browsers for smaller output
      target: "es2022",
      // Warn on chunks > 500kb
      chunkSizeWarningLimit: 500,
      rollupOptions: {
        output: {
          // Manual chunk splitting for optimal caching
          manualChunks: (id: string) => {
            if (id.includes("node_modules")) {
              if (
                id.includes("react") ||
                id.includes("react-dom") ||
                id.includes("react-router")
              ) {
                return "vendor-react";
              }
              if (id.includes("framer-motion")) {
                return "vendor-motion";
              }
              if (id.includes("three")) {
                return "vendor-three";
              }
              if (id.includes("@radix-ui")) {
                return "vendor-radix";
              }
              if (
                id.includes("react-hook-form") ||
                id.includes("@hookform") ||
                id.includes("zod")
              ) {
                return "vendor-forms";
              }
              if (id.includes("lucide-react")) {
                return "vendor-icons";
              }
            }
          },
        },
      },
      // Enable source maps for production debugging (useful with Vercel Error Tracking / Sentry)
      sourcemap: true,
      // Minify with esbuild (default, fastest)
      minify: "esbuild",
    },

    // Optimize deps pre-bundling
    optimizeDeps: {
      include: [
        "react",
        "react-dom",
        "react-router-dom",
        "framer-motion",
      ],
    },
  };
});
