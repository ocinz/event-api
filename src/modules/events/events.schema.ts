import z from "zod";

export const createEventSchema = z.object({
  name: z.string().min(3),
  description: z.string().min(3),
  location: z.string().min(3),
  dateTime: z.string().min(3),
});

export const paramEventSchema = z.object({
  id: z.string().length(36),
});

export const updateEventSchema = z.object({
  name: z.string().min(3),
  description: z.string().min(3),
  location: z.string().min(3),
  dateTime: z.string().min(3),
});
