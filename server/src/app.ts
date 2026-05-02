import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import hpp from "hpp";
import compression from "compression";
import { pinoHttp } from "pino-http";
import { randomUUID } from "node:crypto";
import { CONFIG, logger } from "./config";
import router from "./router";
import cookieParser from "cookie-parser";
import { apiLimiter, errorHandler, routeNotFoundHandler } from "./middleware";
import { db } from "./lib";
import { sql } from "drizzle-orm";

const app = express();

app.set("trust proxy", CONFIG.server.trustProxy); // Trust proxy for correct req.ip
app.use(helmet()); // Security Headers

// CORS
app.use(
  cors({
    origin: CONFIG.cors.origin,
    credentials: true,
  }),
);

// Req. Parsing
app.use(express.json({ limit: CONFIG.server.bodyLimit }));
app.use(express.urlencoded({ extended: true, limit: CONFIG.server.bodyLimit }));
app.use(cookieParser());

app.use(hpp()); // Prevent HTTP parameter pollution
app.use(compression({ threshold: "10kb" }));

// Pino logging
app.use(
  pinoHttp({
    logger,
    genReqId: () => randomUUID(),
  }),
);

app.get("/ping", async (_req, res) => {
  try {
    // Database liveness check
    await db.execute(sql`SELECT 1`);

    res.json({
      status: "🟢 PONG",
      db: "CONNECTED",
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      status: "🔴 PONG",
      db: "DISCONNECTED",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

app.use(CONFIG.server.apiPrefix, apiLimiter); // Global Rate Limiter
app.use(CONFIG.server.apiPrefix, router);

// Error Handler Middleware
app.use(routeNotFoundHandler);
app.use(errorHandler);

export default app;
