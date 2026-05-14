import { Elysia } from "elysia";

export const venueRoutes = new Elysia({ prefix: "/venues" })
  .get("/", () => {
    return {
      success: true,
      message: "GET all venues success",
      data: [],
    };
  });