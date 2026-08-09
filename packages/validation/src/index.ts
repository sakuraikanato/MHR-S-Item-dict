import { z } from "zod";

export const gameVersionSchema = z.enum(["rise", "sunbreak"]);

export const apiSuccessSchema = <T extends z.ZodTypeAny>(schema: T) =>
  z.object({
    data: schema,
    error: z.null(),
  });

export const apiErrorSchema = z.object({
  data: z.null(),
  error: z.object({
    code: z.string(),
    message: z.string(),
  }),
});

export const itemQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  rarity: z.coerce.number().int().min(1).max(10).optional(),
  version: gameVersionSchema.optional(),
});

export const monsterQuerySchema = z.object({
  search: z.string().optional(),
  category: z.string().optional(),
  version: gameVersionSchema.optional(),
});

export const loginSchema = z.object({
  username: z.string().min(3).max(64),
  password: z.string().min(8).max(128),
});

export const developerUserCreateSchema = z.object({
  username: z.string().min(3).max(64),
  password: z.string().min(12).max(128),
  role: z.enum(["developer"]),
  token: z.string().min(12),
});

export const deleteRequestSchema = z.object({
  token: z.string().min(12),
});

export const itemCategorySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
  parentId: z.number().int().nullable(),
  displayOrder: z.number().int(),
  isVisible: z.boolean(),
});

export const itemSchema = z.object({
  id: z.number().int(),
  slug: z.string(),
  name: z.string(),
  reading: z.string(),
  description: z.string(),
  categoryId: z.number().int(),
  rarity: z.number().int(),
  iconUrl: z.string(),
  gameVersion: gameVersionSchema,
  notes: z.string(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const itemAcquisitionSchema = z.object({
  id: z.number().int(),
  itemId: z.number().int(),
  gameVersion: gameVersionSchema,
  sourceType: z.string(),
  sourceName: z.string(),
  rank: z.string(),
  method: z.string(),
  condition: z.string(),
  quantity: z.string(),
  probability: z.string(),
  notes: z.string(),
});

export const monsterCategorySchema = z.object({
  id: z.number().int(),
  name: z.string(),
  slug: z.string(),
  parentId: z.number().int().nullable(),
  displayOrder: z.number().int(),
  isVisible: z.boolean(),
});

export const monsterSchema = z.object({
  id: z.number().int(),
  slug: z.string(),
  name: z.string(),
  reading: z.string(),
  description: z.string(),
  categoryId: z.number().int(),
  gameVersion: gameVersionSchema,
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const monsterMediaSchema = z.object({
  id: z.number().int(),
  monsterId: z.number().int(),
  gameVersion: gameVersionSchema,
  mediaType: z.enum(["hitzone", "weakness", "drop"]),
  imageUrl: z.string(),
  altText: z.string(),
  caption: z.string(),
  displayOrder: z.number().int(),
});