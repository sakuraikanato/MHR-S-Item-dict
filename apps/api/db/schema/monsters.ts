import { int, mysqlTable, text, varchar } from "drizzle-orm/mysql-core";
import { monsterCategories } from "./monster-categories";

export const monsters = mysqlTable("monsters", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }).notNull(),
  reading: varchar("reading", { length: 255 }).notNull(),
  description: text("description").notNull(),
  categoryId: int("category_id").notNull().references(() => monsterCategories.id),
  gameVersion: varchar("game_version", { length: 255 }).notNull(),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at").notNull().default("CURRENT_TIMESTAMP"),
});