import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss()],
    server: { proxy: { "/api/v1": "http://localhost:8081" } },
    resolve: {
        alias: {
            "@": path.resolve(__dirname, "./src"),
        },
    },
});
