import { int, mysqlTable, text, varchar } from "drizzle-orm/mysql-core";
import { items } from "./items";

export const itemAcquisitions = mysqlTable("item_acquisitions", {
  id: int("id").autoincrement().primaryKey(),
  itemId: int("item_id").notNull().references(() => items.id),
  gameVersion: varchar("game_version", { length: 255 }).notNull(),
  sourceType: varchar("source_type", { length: 255 }).notNull(),
  sourceName: varchar("source_name", { length: 255 }).notNull(),
  rank: varchar("rank", { length: 31 }).notNull(),
  method: varchar("method", { length: 255 }).notNull(),
  condition: varchar("condition", { length: 255 }).notNull(),
  quantity: varchar("quantity", { length: 31 }).notNull(),
  probability: varchar("probability", { length: 31 }).notNull(),
  notes: text("notes").notNull(),
});