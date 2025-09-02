import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/erp": {
        target: "https://quicks.ae",
        changeOrigin: true,
        secure: true,
      },
    },
  },
});
