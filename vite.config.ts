import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import type { Plugin, PreviewServer, ViteDevServer } from "vite";
import { defineConfig } from "vite";

function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function readSetupKey(root: string): string {
  const fromEnv = process.env.FAROS_SETUP_KEY?.trim();
  if (fromEnv) return fromEnv;
  const file = path.resolve(root, ".faros-setup");
  try {
    const stored = fs.readFileSync(file, "utf8").trim();
    if (stored) return stored;
  } catch {
    /* create one below */
  }
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(8);
  let code = "";
  for (const byte of bytes) code += alphabet[byte % alphabet.length];
  fs.writeFileSync(file, `${code}\n`, { mode: 0o600 });
  return code;
}

function attachSetup(server: ViteDevServer | PreviewServer) {
  const key = readSetupKey(server.config.root);
  server.config.logger.info(`Φάρος admin setup code: ${key}`);
  server.middlewares.use("/api/admin-setup", (req, res, next) => {
    if (req.method !== "POST") {
      next();
      return;
    }
    const chunks: Buffer[] = [];
    let size = 0;
    let tooBig = false;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > 4096) {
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
      let code = "";
      try {
        const data = JSON.parse(Buffer.concat(chunks).toString("utf8")) as { code?: unknown };
        code = typeof data.code === "string" ? data.code : "";
      } catch {
        res.statusCode = 400;
        res.end("bad json");
        return;
      }
      const ok = code.length > 0 && safeEqual(code, key);
      res.statusCode = ok ? 200 : 403;
      res.setHeader("Content-Type", "application/json");
      res.setHeader("Cache-Control", "no-store");
      res.end(ok ? '{"ok":true}' : '{"ok":false}');
    });
  });
}

function farosContent(): Plugin {
  return {
    name: "faros-content",
    configureServer(server) {
      attachSetup(server);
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
    configurePreviewServer(server) {
      attachSetup(server);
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
