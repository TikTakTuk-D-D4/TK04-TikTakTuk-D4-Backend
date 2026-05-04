import { Elysia, t } from "elysia";
import {
  createPromotions,
  deletePromotionsById,
  getPromotions,
  getPromotionsById,
  updatePromotionsById,
} from "./promotions.service";

export const promotionRoutes = new Elysia({ prefix: "/promotions" })
  .get("/", async () => ({
    success: true,
    data: await getPromotions(),
  }))

  .get("/:id", async ({ params }) => ({
    success: true,
    data: await getPromotionsById(params.id),
  }))

  .post(
    "/",
    async ({ body }) => ({
      success: true,
      data: await createPromotions(body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .patch(
    "/:id",
    async ({ params, body }) => ({
      success: true,
      data: await updatePromotionsById(params.id, body),
    }),
    {
      body: t.Record(t.String(), t.Any()),
    }
  )

  .delete("/:id", async ({ params }) => ({
    success: true,
    data: await deletePromotionsById(params.id),
  }));
