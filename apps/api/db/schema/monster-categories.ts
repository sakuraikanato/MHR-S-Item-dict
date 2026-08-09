import { boolean, int, mysqlTable, text } from "drizzle-orm/mysql-core";

export const monsterCategories = mysqlTable("monster_categories", {
  id: int("id").autoincrement().primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  parentId: int("parent_id"),
  displayOrder: int("display_order").notNull().default(0),
  isVisible: boolean("is_visible").notNull().default(true),
});