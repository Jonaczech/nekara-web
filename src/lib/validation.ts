import { z } from "zod";

export const ticketSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(20).max(5000),
  website: z.string().max(0).optional(),
});

export const postSchema = z.object({
  title: z.string().trim().min(3).max(160),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  excerpt: z.string().trim().min(10).max(320),
  content: z.string().trim().min(10).max(50000),
  coverImage: z.string().trim().url().or(z.literal("")),
  categoryId: z.string().min(1),
  status: z.enum(["DRAFT", "PUBLISHED", "HIDDEN"]),
  publishedAt: z.string().optional(),
});
