import { Elysia } from "elysia";
import { getDashboardSummary } from "./dashboard.service";

export const dashboardRoutes = new Elysia({ prefix: "/dashboard" })
  .get("/", async () => ({
    success: true,
    data: await getDashboardSummary(),
  }));
