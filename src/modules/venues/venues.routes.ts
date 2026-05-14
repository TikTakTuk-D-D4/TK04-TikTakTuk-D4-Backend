import { Elysia } from "elysia";
import {
  getVenues,
  getVenueById,
  createVenue,
  updateVenue,
  deleteVenue,
} from "./venues.service";

export const venueRoutes = new Elysia({ prefix: "/venues" })
  .get("/", async () => {
    const data = await getVenues();

    return {
      success: true,
      message: "Venues fetched successfully",
      data,
    };
  })

  .get("/:id", async ({ params }: any) => {
    const data = await getVenueById(params.id);

    return {
      success: true,
      data,
    };
  })

  .post("/", async ({ body }: any) => {
    const data = await createVenue(body);

    return {
      success: true,
      message: "Venue created successfully",
      data,
    };
  })

  .put("/:id", async ({ params, body }: any) => {
    const data = await updateVenue(params.id, body);

    return {
      success: true,
      message: "Venue updated successfully",
      data,
    };
  })

  .delete("/:id", async ({ params }: any) => {
    const data = await deleteVenue(params.id);

    return {
      success: true,
      message: "Venue deleted successfully",
      data,
    };
  });