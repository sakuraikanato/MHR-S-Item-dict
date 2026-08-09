import { int, mysqlTable, text } from "drizzle-orm/mysql-core";
import { itemCategories } from "./item-categories";

export const items = mysqlTable("items", {
  id: int("id").autoincrement().primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  reading: text("reading").notNull(),
  description: text("description").notNull(),
  categoryId: int("category_id").notNull().references(() => itemCategories.id),
  rarity: int("rarity").notNull(),
  iconUrl: text("icon_url").notNull(),
  gameVersion: text("game_version").notNull(),
  notes: text("notes").notNull(),
  createdAt: text("created_at").notNull().default("CURRENT_TIMESTAMP"),
  updatedAt: text("updated_at").notNull().default("CURRENT_TIMESTAMP"),
});