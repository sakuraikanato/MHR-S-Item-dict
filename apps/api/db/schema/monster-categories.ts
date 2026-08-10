import { boolean, int, mysqlTable, text, varchar } from "drizzle-orm/mysql-core";

export const monsterCategories = mysqlTable("monster_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  parentId: int("parent_id"),
  displayOrder: int("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
});