import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv"

dotenv.config({ path:"./.env", debug: true, override: true})
export default defineConfig({
  schema: "./db/schema/**/*.ts",
  out: "./drizzle",
  dialect: "mysql",
  dbCredentials: {
    host: process.env.MYSQL_HOST ?? "localhost",
    port: Number(process.env.MYSQL_PORT ?? 3306),
    user: process.env.MYSQL_USER ?? "root",
    password: process.env.MYSQL_PASSWORD ?? "mhrs_password",
    database: process.env.MYSQL_DATABASE ?? "mhr_s_item_dict",
  },
});