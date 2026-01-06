import z from "zod";

export const createParticipantSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  eventId: z.string().length(36),
});

export const paramParticipantSchema = z.object({
  id: z.string().length(36),
});

export const updateParticipantSchema = z.object({
  name: z.string().min(3),
  email: z.email(),
  eventId: z.string().length(36),
});
