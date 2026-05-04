import { Elysia, t } from "elysia";
import {
  createTickets,
  deleteTicketsById,
  getTickets,
  getTicketsById,
  updateTicketsById,
} from "./tickets.service";

export const ticketRoutes = new Elysia({ prefix: "/tickets" })
  .get("/", async () => ({
    success: true,
    data: await getTickets(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getTicketsById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createTickets(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateTicketsById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deleteTicketsById(params.id),
  }));
