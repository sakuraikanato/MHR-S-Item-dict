import z from "zod"

export const createItemCategorySchema = z.object({
  name: z.string().max(255),
  slug: z.string().max(255),
  parentId: z.number().int().nullable(),
})