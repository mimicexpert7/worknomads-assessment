import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const registerSchema = loginSchema
    .extend({
        confirmPassword: z.string().min(6),
    })
    .refine((v) => v.password === v.confirmPassword, {
        path: ["confirmPassword"],
        message: "Passwords do not match",
    });

export const bookSchema = z.object({
    title: z.string().min(1),
    author: z.string().min(1),
    isbn: z.string().min(10).max(17),
    description: z.string().optional(),
    publishedAt: z.string().optional(),
    coverUrl: z.string().url().optional(),
});

export const feedbackSchema = z.object({
    rating: z.number().min(1).max(5),
    comment: z.string().min(3).max(500),
});
