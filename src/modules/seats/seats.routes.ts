import { Elysia, t } from "elysia";
import {
  createSeats,
  deleteSeatsById,
  getSeats,
  getSeatsById,
  updateSeatsById,
} from "./seats.service";

export const seatRoutes = new Elysia({ prefix: "/seats" })
  .get("/", async () => ({
    success: true,
    data: await getSeats(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getSeatsById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createSeats(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateSeatsById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deleteSeatsById(params.id),
  }));
