import { z } from "zod";    

export const createTaskSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }),
    description: z.string().optional(),
    priority: z.enum(["low", "medium", "high"]).optional(),
});

export const updateTaskSchema = z.object({
    title: z.string().min(1, { message: "Title is required" }).optional(),
    description: z.string().optional(),
    status: z.enum(["low", "medium", "high"]).optional(),
});