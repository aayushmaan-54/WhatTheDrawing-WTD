import http from "node:http";
import app from "./app";
import { CONFIG, logger } from "./config";
import { pool, db, redis } from "./lib";
import { sql } from "drizzle-orm";

let server: http.Server | undefined;
let isShuttingDown = false;

const start = async () => {
  try {
    // Verify DB Connection
    await db.execute(sql`SELECT 1`);
    logger.info("🗄️  Database connection established");

    server = app.listen(CONFIG.server.port, () => {
      logger.info(
        `🚀  Server running in ${CONFIG.env} mode on port ${CONFIG.server.port}`,
      );

      logger.info(
        `📡  API available at http://localhost:${CONFIG.server.port}${CONFIG.server.apiPrefix}`,
      );
    });

    server.on("error", (err) => {
      logger.error({ err }, "Server runtime error");
      shutdown("serverError");
    });
  } catch (err) {
    logger.error({ err }, "Fatal: Server failed to start");
    process.exit(1);
  }
};

const shutdown = async (signal: string): Promise<void> => {
  if (isShuttingDown) return;
  isShuttingDown = true;

  const isError = [
    "unhandledRejection",
    "uncaughtException",
    "serverError",
  ].includes(signal);
  logger.info(`Shutting down (${signal})`);

  setTimeout(() => {
    logger.error("Shutdown timed out, forcing exit");
    process.exit(1);
  }, 10_000).unref();

  if (server) {
    server.closeAllConnections();

    server.close(async () => {
      logger.info("HTTP server closed");

      try {
        if (redis) {
          await redis.quit();
          logger.info("Redis connection closed");
        }

        await pool.end();
        logger.info("Database pool closed");

        process.exit(isError ? 1 : 0);
      } catch (err) {
        logger.error({ err }, "Error during cleanup");
        process.exit(1);
      }
    });
  } else {
    process.exit(isError ? 1 : 0);
  }
};

process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

process.on("unhandledRejection", (reason) => {
  logger.error({ reason }, "Unhandled rejection");
  shutdown("unhandledRejection");
});

process.on("uncaughtException", (err) => {
  logger.error({ err }, "Uncaught exception");
  shutdown("uncaughtException");
});

start();
