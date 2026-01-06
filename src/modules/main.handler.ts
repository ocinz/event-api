import { Hono } from "hono";
import { eventsHandler } from "./events/events.handler.js";
import { participantsHandler } from "./participants/participants.handler.js";

export const handler = new Hono()
  .get("/", (c) => {
    return c.text("Hello Hono!");
  })
  .route("/events", eventsHandler)
  .route("/participants", participantsHandler);
