import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";

import { authRoutes } from "./modules/auth/auth.routes";
import { venueRoutes } from "./modules/venues/venues.routes";
import { eventRoutes } from "./modules/events/events.routes";
import { artistRoutes } from "./modules/artists/artists.routes";
import { ticketCategoryRoutes } from "./modules/ticket-categories/ticket-categories.routes";
import { orderRoutes } from "./modules/orders/orders.routes";
import { promotionRoutes } from "./modules/promotions/promotions.routes";
import { ticketRoutes } from "./modules/tickets/tickets.routes";
import { seatRoutes } from "./modules/seats/seats.routes";
import { dashboardRoutes } from "./modules/dashboard/dashboard.routes";
import { formatError } from "./shared/errors";

export const app = new Elysia({ prefix: "/api" })
  .use(
    cors({
      origin: process.env.FRONTEND_URL || "http://localhost:5173",
      credentials: true,
    })
  )
  .onError(({ error, set }) => {
    const formatted = formatError(error);
    set.status = formatted.status;

    return {
      success: false,
      message: formatted.message,
    };
  })
  .get("/health", () => ({
    success: true,
    message: "TikTakTuk API is healthy",
  }))
  .use(authRoutes)
  .use(venueRoutes)
  .use(eventRoutes)
  .use(artistRoutes)
  .use(ticketCategoryRoutes)
  .use(orderRoutes)
  .use(promotionRoutes)
  .use(ticketRoutes)
  .use(seatRoutes)
  .use(dashboardRoutes);