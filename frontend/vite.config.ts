import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { readFileSync } from "node:fs";

const modelPath = "ocr/eng.traineddata.gz";
const model = () =>
  readFileSync(
    path.resolve(
      __dirname,
      "node_modules/@tesseract.js-data/eng/4.0.0_best_int/eng.traineddata.gz",
    ),
  );

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    proxy: { "/api": "http://127.0.0.1:3001" },
  },
  plugins: [
    react(),
    {
      name: "local-ocr-model",
      configureServer(server) {
        server.middlewares.use("/" + modelPath, (_request, response) => {
          response.setHeader("Content-Type", "application/octet-stream");
          response.end(model());
        });
      },
      generateBundle() {
        this.emitFile({ type: "asset", fileName: modelPath, source: model() });
      },
    },
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
