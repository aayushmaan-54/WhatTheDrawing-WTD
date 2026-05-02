import "dotenv/config";
import { defineConfig } from "drizzle-kit";
import { CONFIG } from "./src/config/app.config";

const url = CONFIG.db.poolUrl;
if (!url) throw new Error("NEONDB_POOL_URL is required for drizzle-kit");

export default defineConfig({
  schema: "./src/drizzle/schema",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: { url },
  verbose: true,
  strict: true,
  migrations: {
    table: "__drizzle_migrations",
    schema: "public",
  },
});
