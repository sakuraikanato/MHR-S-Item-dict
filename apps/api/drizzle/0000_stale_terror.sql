CREATE TABLE `item_acquisitions` (
	`id` int AUTO_INCREMENT NOT NULL,
	`item_id` int NOT NULL,
	`game_version` text NOT NULL,
	`source_type` text NOT NULL,
	`source_name` text NOT NULL,
	`rank` text NOT NULL,
	`method` text NOT NULL,
	`condition` text NOT NULL,
	`quantity` text NOT NULL,
	`probability` text NOT NULL,
	`notes` text NOT NULL,
	CONSTRAINT `item_acquisitions_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `item_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`parent_id` int,
	`display_order` int NOT NULL DEFAULT 0,
	`is_visible` boolean NOT NULL DEFAULT true,
	CONSTRAINT `item_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `item_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `items` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`reading` text NOT NULL,
	`description` text NOT NULL,
	`category_id` int NOT NULL,
	`rarity` int NOT NULL,
	`icon_url` text NOT NULL,
	`game_version` text NOT NULL,
	`notes` text NOT NULL,
	`created_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	`updated_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	CONSTRAINT `items_id` PRIMARY KEY(`id`),
	CONSTRAINT `items_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `monster_categories` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`parent_id` int,
	`display_order` int NOT NULL DEFAULT 0,
	`is_visible` boolean NOT NULL DEFAULT true,
	CONSTRAINT `monster_categories_id` PRIMARY KEY(`id`),
	CONSTRAINT `monster_categories_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `monster_media` (
	`id` int AUTO_INCREMENT NOT NULL,
	`monster_id` int NOT NULL,
	`game_version` text NOT NULL,
	`media_type` text NOT NULL,
	`image_url` text NOT NULL,
	`alt_text` text NOT NULL,
	`caption` text NOT NULL,
	`display_order` int NOT NULL DEFAULT 0,
	CONSTRAINT `monster_media_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `monsters` (
	`id` int AUTO_INCREMENT NOT NULL,
	`slug` text NOT NULL,
	`name` text NOT NULL,
	`reading` text NOT NULL,
	`description` text NOT NULL,
	`category_id` int NOT NULL,
	`game_version` text NOT NULL,
	`created_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	`updated_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	CONSTRAINT `monsters_id` PRIMARY KEY(`id`),
	CONSTRAINT `monsters_slug_unique` UNIQUE(`slug`)
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` int AUTO_INCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text NOT NULL,
	`token_version` int NOT NULL DEFAULT 1,
	`is_active` boolean NOT NULL DEFAULT true,
	`created_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	`updated_at` text NOT NULL DEFAULT ('CURRENT_TIMESTAMP'),
	CONSTRAINT `users_id` PRIMARY KEY(`id`),
	CONSTRAINT `users_username_unique` UNIQUE(`username`)
);
--> statement-breakpoint
ALTER TABLE `item_acquisitions` ADD CONSTRAINT `item_acquisitions_item_id_items_id_fk` FOREIGN KEY (`item_id`) REFERENCES `items`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `items` ADD CONSTRAINT `items_category_id_item_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `item_categories`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `monster_media` ADD CONSTRAINT `monster_media_monster_id_monsters_id_fk` FOREIGN KEY (`monster_id`) REFERENCES `monsters`(`id`) ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE `monsters` ADD CONSTRAINT `monsters_category_id_monster_categories_id_fk` FOREIGN KEY (`category_id`) REFERENCES `monster_categories`(`id`) ON DELETE no action ON UPDATE no action;