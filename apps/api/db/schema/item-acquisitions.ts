import { int, mysqlTable, text } from "drizzle-orm/mysql-core";
import { items } from "./items";

export const itemAcquisitions = mysqlTable("item_acquisitions", {
  id: int("id").autoincrement().primaryKey(),
  itemId: int("item_id").notNull().references(() => items.id),
  gameVersion: text("game_version").notNull(),
  sourceType: text("source_type").notNull(),
  sourceName: text("source_name").notNull(),
  rank: text("rank").notNull(),
  method: text("method").notNull(),
  condition: text("condition").notNull(),
  quantity: text("quantity").notNull(),
  probability: text("probability").notNull(),
  notes: text("notes").notNull(),
});