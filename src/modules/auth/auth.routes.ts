import { Elysia, t } from "elysia";
import {
  login,
  register,
  getCurrentUser,
  logout,
} from "./auth.service";

export const authRoutes = new Elysia({ prefix: "/auth" })
  .post(
    "/login",
    async ({ body }) => ({
      success: true,
      data: await login(body),
    }),
    {
      body: t.Object({
        username: t.String(),
        password: t.String(),
      }),
    }
  )

  .post(
    "/register",
    async ({ body }) => ({
      success: true,
      data: await register(body),
    }),
    {
      body: t.Object({
        username: t.String(),
        password: t.String(),
        role: t.String(),
        name: t.Optional(t.String()),
      }),
    }
  )

  .get("/me", async () => ({
    success: true,
    data: await getCurrentUser(),
  }))

  .post("/logout", async () => ({
    success: true,
    data: await logout(),
  }));
