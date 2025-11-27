import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vercel will run `npm run build` and serve the `dist` folder.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist"
  }
});
