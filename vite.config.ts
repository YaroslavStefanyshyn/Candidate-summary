import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	plugins: [react()],
	resolve: {
		alias: {
			"@shared": resolve(__dirname, "src/shared"),
			"@features": resolve(__dirname, "src/features"),
			"@app": resolve(__dirname, "src/app"),
		},
	},
	server: {
		proxy: {
			"/api": {
				target: "https://test-task-mock-api-pdbw.onrender.com",
				changeOrigin: true,
				secure: false,
			},
		},
	},
});
