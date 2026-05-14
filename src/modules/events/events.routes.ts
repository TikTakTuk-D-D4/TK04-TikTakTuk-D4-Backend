import { Elysia } from "elysia";

export const eventRoutes = new Elysia({ prefix: "/events" })
  .get("/", () => {
    return {
      success: true,
      message: "GET all events success",
      data: [],
    };
  })
  .get("/:id", ({ params }) => {
    return {
      success: true,
      message: "GET event by id success",
      data: {
        id: params.id,
      },
    };
  });