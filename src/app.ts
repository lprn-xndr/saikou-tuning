import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import jwt from "@fastify/jwt";
import { env } from "@/config/env";

export function buildApp() {
  const app = Fastify({
    logger:
      env.NODE_ENV === "development"
        ? {
            transport: {
              target: "pino-pretty", // human-readable logs in dev
              options: {
                colorize: true,
                translateTime: "HH:MM:ss",
                ignore: "pid,hostname",
              },
            },
          }
        : true, // plain JSON logs in production (what log services expect)
  });

  // Register security plugins
  app.register(helmet);
  app.register(cors, {
    origin: env.NODE_ENV === "development",
    credentials: true,
  });
  app.register(jwt, {
    secret: env.JWT_SECRET,
  });

  // Health check route - useful for development platforms
  app.get("/health", async () => {
    return { status: "ok", timestamp: new Date().toISOString() };
  });

  return app;
}
