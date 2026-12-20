import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    proxy: {
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
        secure: false,
        configure: (proxy) => {
          proxy.on("proxyRes", (proxyRes) => {
            const cookies = proxyRes.headers["set-cookie"];
            if (!cookies?.length) return;
            proxyRes.headers["set-cookie"] = cookies.map((cookie) =>
              cookie
                .replace(/;\s*secure/gi, "")
                .replace(/;\s*domain=[^;]+/gi, "")
                .replace(/;\s*samesite=[^;]+/gi, "; SameSite=Lax"),
            );
          });
        },
      },
    },
  },
});
