import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // ISO 日期字符串，例如 2026-06-16
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // draft: true 不会出现在首页/RSS 中，便于预发布
    draft: z.boolean().default(false),
    // 封面图，可选
    heroImage: z.string().optional(),
  }),
});

export const collections = { posts };
