import { Elysia, t } from "elysia";
import {
  createOrders,
  deleteOrdersById,
  getOrders,
  getOrdersById,
  updateOrdersById,
} from "./orders.service";

export const orderRoutes = new Elysia({ prefix: "/orders" })
  .get("/", async () => ({
    success: true,
    data: await getOrders(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getOrdersById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createOrders(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateOrdersById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deleteOrdersById(params.id),
  }));
