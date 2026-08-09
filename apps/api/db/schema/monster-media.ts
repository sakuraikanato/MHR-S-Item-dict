import { int, mysqlTable, text } from "drizzle-orm/mysql-core";
import { monsters } from "./monsters";

export const monsterMedia = mysqlTable("monster_media", {
  id: int("id").autoincrement().primaryKey(),
  monsterId: int("monster_id").notNull().references(() => monsters.id),
  gameVersion: text("game_version").notNull(),
  mediaType: text("media_type").notNull(),
  imageUrl: text("image_url").notNull(),
  altText: text("alt_text").notNull(),
  caption: text("caption").notNull(),
  displayOrder: int("display_order").notNull().default(0),
});