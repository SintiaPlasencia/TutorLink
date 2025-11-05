import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

// Load .env.local first (for Next.js compatibility), then .env as fallback
const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, ".env.local") });
dotenv.config({ path: join(__dirname, ".env") });

const base = {
  client: "mysql2",
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
  },
  migrations: { directory: "./server/migrations" },
  seeds: { directory: "./server/seeds" },
  pool: { min: 0, max: 10 },
};

export default {
  development: base,
  production: base, // you'll override env vars on AWS
};
