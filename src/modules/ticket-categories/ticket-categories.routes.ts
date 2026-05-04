import { Elysia, t } from "elysia";
import {
  createTicketCategories,
  deleteTicketCategoriesById,
  getTicketCategories,
  getTicketCategoriesById,
  updateTicketCategoriesById,
} from "./ticket-categories.service";

export const ticketCategoryRoutes = new Elysia({ prefix: "/ticket-categories" })
  .get("/", async () => ({
    success: true,
    data: await getTicketCategories(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getTicketCategoriesById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createTicketCategories(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateTicketCategoriesById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deleteTicketCategoriesById(params.id),
  }));
