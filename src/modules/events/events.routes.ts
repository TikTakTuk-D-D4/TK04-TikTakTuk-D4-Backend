import { Elysia, t } from "elysia";
import {
  createEvents,
  deleteEventsById,
  getEvents,
  getEventsById,
  updateEventsById,
} from "./events.service";

export const eventRoutes = new Elysia({ prefix: "/events" })
  .get("/", async () => ({
    success: true,
    data: await getEvents(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getEventsById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createEvents(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateEventsById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deleteEventsById(params.id),
  }));
