import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 3000,
  },
  // Use the "paths" from tsconfig.json (the "@/" alias), so Vite and TypeScript agree.
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart(),
    // The React plugin must come after the Start plugin.
    viteReact(),
  ],
});
