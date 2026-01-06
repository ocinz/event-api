import "dotenv/config";

import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { handle } from "hono/cloudflare-pages";
import { handler } from "./modules/main.handler.js";

const app = new Hono();

// cors
app.use(
  cors({
    origin: ["http://localhost:3000"],
    allowHeaders: ["Authorizations", "Content-Type"],
    allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  })
);

// mount handler
app.route("/api/v1", handler);

// fallback
app.notFound((c) => {
  return c.json("Not Found", 404);
});

// error handling
app.onError((error, c) => {
  return c.json({ error });
});

serve(
  {
    fetch: app.fetch,
    port: 3000,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  }
);
