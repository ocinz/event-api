import { Hono } from "hono";
import { prisma } from "../../config/prisma.js";
import { zValidator } from "@hono/zod-validator";
import {
  createParticipantSchema,
  paramParticipantSchema,
  updateParticipantSchema,
} from "./participants.schema.js";

export const participantsHandler = new Hono()
  .get("/", async (c) => {
    const participants = await prisma.participant.findMany();
    return c.json({ participants });
  })
  .get("/:id", zValidator("param", paramParticipantSchema), async (c) => {
    const { id } = c.req.valid("param");
    const participant = await prisma.participant.findFirst({
      where: { id },
    });
    return c.json({ participant });
  })
  .post("/", zValidator("json", createParticipantSchema), async (c) => {
    const body = c.req.valid("json");
    const participant = await prisma.participant.create({
      data: body,
    });
    return c.json({ participant }, 201);
  })
  .patch(
    "/:id",
    zValidator("param", paramParticipantSchema),
    zValidator("json", updateParticipantSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const body = c.req.valid("json");

      const participant = await prisma.participant.update({
        where: { id },
        data: body,
      });
      return c.json({ participant });
    }
  )
  .delete("/:id", zValidator("param", paramParticipantSchema), async (c) => {
    const { id } = c.req.valid("param");
    await prisma.participant.delete({
      where: { id },
    });
    return c.json("Participant deleted successfully");
  });
