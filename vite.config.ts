import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

function farosContent(): Plugin {
  return {
    name: "faros-content",
    configureServer(server) {
      server.middlewares.use("/api/content", (req, res, next) => {
        const file = path.resolve(server.config.root, "public/content.json");
        if (req.method === "PUT") {
          const chunks: Buffer[] = [];
          let size = 0;
          let tooBig = false;
          req.on("data", (chunk: Buffer) => {
            size += chunk.length;
            if (size > 2_000_000) {
              tooBig = true;
              res.statusCode = 413;
              res.end("too large");
              req.destroy();
              return;
            }
            chunks.push(chunk);
          });
          req.on("end", () => {
            if (tooBig || res.writableEnded) return;
            try {
              const data = JSON.parse(Buffer.concat(chunks).toString("utf8")) as { topics?: unknown };
              if (!data || !Array.isArray(data.topics)) {
                res.statusCode = 400;
                res.end("topics");
                return;
              }
              fs.mkdirSync(path.dirname(file), { recursive: true });
              fs.writeFileSync(file, JSON.stringify(data, null, 2));
              res.setHeader("Content-Type", "application/json");
              res.end('{"ok":true}');
            } catch {
              res.statusCode = 400;
              res.end("bad json");
            }
          });
          return;
        }
        if (req.method === "DELETE") {
          fs.rmSync(file, { force: true });
          res.setHeader("Content-Type", "application/json");
          res.end('{"ok":true}');
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [react(), farosContent()],
  preview: {
    host: true,
    allowedHosts: ["faroskids.onrender.com"],
  },
});
