import { Elysia } from "elysia";

export const artistRoutes = new Elysia({ prefix: "/artists" })
  .get("/", () => ({
    success: true,
    message: "Artists module is ready. TODO: implement GET /artists",
    data: [],
  }));
