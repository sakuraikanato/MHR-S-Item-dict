import { int, mysqlTable, text } from "drizzle-orm/mysql-core";
import { monsterCategories } from "./monster-categories";

export const monsters = mysqlTable("monsters", {
  id: int("id").autoincrement().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  reading: text("reading").notNull(),
  description: text("description").notNull(),
  categoryId: int("category_id").notNull().references(() => monsterCategories.id),
  gameVersion: text("game_version").notNull(),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at").notNull().default("CURRENT_TIMESTAMP"),
});