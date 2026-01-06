import { Hono } from "hono";
import { prisma } from "../../config/prisma.js";
import { zValidator } from "@hono/zod-validator";
import {
  createEventSchema,
  paramEventSchema,
  updateEventSchema,
} from "./events.schema.js";
import { id } from "zod/locales";

export const eventsHandler = new Hono()
  .get("/", async (c) => {
    const events = await prisma.event.findMany({
      include: { participants: true },
    });
    return c.json({ events });
  })
  .get("/:id", zValidator("param", paramEventSchema), async (c) => {
    const { id } = c.req.valid("param");
    const event = await prisma.event.findFirst({
      where: {
        id,
      },
      include: {
        participants: true,
      },
    });
    return c.json({ event });
  })
  .post("/", zValidator("json", createEventSchema), async (c) => {
    const body = c.req.valid("json");
    const event = await prisma.event.create({
      data: body,
    });
    return c.json({ event }, 201);
  })
  .patch(
    "/:id",
    zValidator("param", paramEventSchema),
    zValidator("json", updateEventSchema),
    async (c) => {
      const { id } = c.req.valid("param");
      const body = c.req.valid("json");
      const event = await prisma.event.update({
        where: {
          id,
        },
        data: body,
      });
      return c.json({ event });
    }
  )
  .delete("/:id", zValidator("param", paramEventSchema), async (c) => {
    const { id } = c.req.valid("param");

    await prisma.event.delete({
      where: { id },
    });
    return c.json("Event deleted successfully");
  });
