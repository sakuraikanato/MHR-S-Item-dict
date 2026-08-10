import { int, mysqlTable, text, varchar } from "drizzle-orm/mysql-core";
import { monsters } from "./monsters";

export const monsterMedia = mysqlTable("monster_media", {
  id: int("id").autoincrement().primaryKey(),
  monsterId: int("monster_id").notNull().references(() => monsters.id),
  gameVersion: varchar("game_version", { length: 255 }).notNull(),
  mediaType: varchar("media_type", { length: 255 }).notNull(),
  imageUrl: text("image_url").notNull(),
  altText: varchar("alt_text", { length: 255 }).notNull(),
  caption: varchar("caption", { length: 255 }).notNull(),
  displayOrder: int("display_order").notNull().default(0),
});