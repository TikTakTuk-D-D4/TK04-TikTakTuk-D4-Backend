import { Elysia, t } from "elysia";
import {
  createOrders,
  deleteOrdersById,
  getOrders,
  getOrdersById,
  updateOrdersById,
} from "./orders.service";

export const orderRoutes = new Elysia({ prefix: "/orders" })
  .get(
    "/",
    async ({ query }) => ({
      success: true,
      data: await getOrders(query),
    }),
    {
      query: t.Object({
        role: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        customerId: t.Optional(t.String()),
        organizerId: t.Optional(t.String()),
        search: t.Optional(t.String()),
        paymentStatus: t.Optional(t.String()),
      }),
    }
  )

  .get(
    "/:id",
    async ({ params, query }) => ({
      success: true,
      data: await getOrdersById(params.id, query),
    }),
    {
      query: t.Object({
        role: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        customerId: t.Optional(t.String()),
        organizerId: t.Optional(t.String()),
      }),
    }
  )

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createOrders(body),
    }),
    {
      body: t.Object({
        role: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        organizerId: t.Optional(t.String()),
        customerId: t.Optional(t.String()),
        user_id: t.Optional(t.String()),
        customer_id: t.Optional(t.String()),
        event_id: t.String(),
        category_id: t.String(),
        quantity: t.Numeric(),
        seat_ids: t.Optional(t.Array(t.String())),
        promo_code: t.Optional(t.String()),
      }),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updateOrdersById(params.id, body),
    }),
    {
      body: t.Object({
        role: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        customerId: t.Optional(t.String()),
        organizerId: t.Optional(t.String()),
        payment_status: t.Optional(t.String()),
        paymentStatus: t.Optional(t.String()),
      }),
    }
  )

  .delete(
    "/:id",
    async ({ params, query }) => ({
      success: true,
      data: await deleteOrdersById(params.id, query),
    }),
    {
      query: t.Object({
        role: t.Optional(t.String()),
        userId: t.Optional(t.String()),
        customerId: t.Optional(t.String()),
        organizerId: t.Optional(t.String()),
      }),
    }
  );
