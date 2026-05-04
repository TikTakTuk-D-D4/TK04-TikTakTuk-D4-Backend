import { Elysia } from "elysia";

export const venueRoutes = new Elysia({ prefix: "/venues" })
  .get("/", () => ({
    success: true,
    message: "Venues module is ready. TODO: implement GET /venues",
    data: [],
  }));
