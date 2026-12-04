import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // A relative base lets one build work at a domain root (Vercel, Netlify,
  // a custom domain) and under a sub-path (https://user.github.io/repo/).
  base: "./",
  build: {
    outDir: "dist",
    sourcemap: false,
    cssCodeSplit: true,
    assetsInlineLimit: 4096,
    rollupOptions: {
      output: {
        // Keep React in its own file so it stays cached when site code changes.
        manualChunks(id) {
          if (id.includes("node_modules/react")) return "react-vendor";
        },
      },
    },
  },
});
