import { z } from "zod";

export const registerSchema = z.object({
  email: z.string().email(),
  username: z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/),
  password: z.string().min(8).max(72),
});

export const loginSchema = z.object({
  identifier: z.string().min(3),
  password: z.string().min(8).max(72),
});

export const subredditSchema = z.object({
  name: z.string().min(3).max(21).regex(/^[a-zA-Z0-9_]+$/),
  title: z.string().min(3).max(50),
  description: z.string().max(300).optional(),
});

export const postSchema = z.object({
  subredditName: z.string().min(3).max(21),
  title: z.string().min(3).max(200),
  content: z.string().max(10000).optional(),
});
