import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import contactHandler from "./api/contact.js";

function localContactApi() {
  return {
    name: "local-contact-api",
    apply: "serve",
    enforce: "pre",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const requestPath = new URL(req.url, "http://localhost").pathname;
        if (requestPath !== "/api/contact") {
          next();
          return;
        }

        if (req.method === "POST") {
          const chunks = [];
          let size = 0;
          for await (const chunk of req) {
            size += chunk.length;
            if (size > 12000) {
              res.statusCode = 413;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  success: false,
                  message: "Request is too large.",
                })
              );
              return;
            }
            chunks.push(chunk);
          }

          try {
            req.body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
          } catch {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(
              JSON.stringify({
                success: false,
                message: "Please check your details and try again.",
              })
            );
            return;
          }
        }

        res.status = (status) => {
          res.statusCode = status;
          return res;
        };
        res.json = (body) => {
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(body));
          return res;
        };
        await contactHandler(req, res);
      });
    },
  };
}

export default defineConfig(({ mode, command }) => {
  if (command === "serve") {
    const env = loadEnv(mode, process.cwd(), "RESEND_");
    for (const name of ["RESEND_API_KEY", "RESEND_EMAIL_DOMAIN"]) {
      if (!process.env[name] && env[name]) {
        process.env[name] = env[name];
      }
    }
  }

  return {
    plugins: [react(), tailwindcss(), localContactApi()],
    build: {
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          manualChunks: (id) => {
            if (id.includes("node_modules")) {
              if (id.includes("react")) return "react";
              if (id.includes("framer-motion")) return "motion";
              if (id.includes("react-icons")) return "icons";
            }
          },
        },
      },
    },
  };
});
