import { Elysia } from "elysia";
import { eventRoutes } from "./modules/events/events.routes";
import { venueRoutes } from "./modules/venues/venues.routes";

const app = new Elysia({
  prefix: "/api",
})
  .get("/", () => {
    return {
      success: true,
      message: "API is running",
    };
  })
  .use(eventRoutes)
  .use(venueRoutes);

app.listen(3000);

console.log("🚀 Server running on http://localhost:3000");