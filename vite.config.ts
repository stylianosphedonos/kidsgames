import { randomBytes } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vite";

const DEV_TOKEN = randomBytes(24).toString("hex");
const LOOPBACK = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

function localRequest(address: string | undefined): boolean {
  return Boolean(address && LOOPBACK.has(address));
}

function farosContent(): Plugin {
  return {
    name: "faros-content",
    config(_, env) {
      if (env.command !== "serve") return;
      return {
        define: {
          "import.meta.env.FAROS_DEV_TOKEN": JSON.stringify(DEV_TOKEN),
        },
      };
    },
    configureServer(server) {
      server.middlewares.use("/api/content", (req, res, next) => {
        const file = path.resolve(server.config.root, "public/content.json");
        const allowed = localRequest(req.socket.remoteAddress) && req.headers["x-faros-dev"] === DEV_TOKEN;
        if (req.method === "PUT") {
          if (!allowed) {
            res.statusCode = 403;
            res.end("forbidden");
            return;
          }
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
          if (!allowed) {
            res.statusCode = 403;
            res.end("forbidden");
            return;
          }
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

function farosCsp(): Plugin {
  const prod = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self'",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
    "form-action 'self'",
  ].join("; ");
  const dev = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' ws: wss:",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "frame-src 'self'",
    "object-src 'none'",
    "base-uri 'none'",
  ].join("; ");
  return {
    name: "faros-csp",
    transformIndexHtml(html, ctx) {
      const policy = ctx.server ? dev : prod;
      if (html.includes("Content-Security-Policy")) return html;
      return html.replace("<head>", `<head>\n    <meta http-equiv="Content-Security-Policy" content="${policy}" />`);
    },
  };
}

const previewHost = process.env.RENDER ? true : "127.0.0.1";

export default defineConfig({
  base: "./",
  plugins: [react(), farosContent(), farosCsp()],
  server: {
    host: "127.0.0.1",
  },
  preview: {
    host: previewHost,
    allowedHosts: ["faroskids.onrender.com"],
  },
});
