import {
  selectVenues,
  selectVenuesById,
  insertVenues,
  updateVenuesById,
  removeVenuesById,
} from "./venues.repository";

export async function getVenues() {
  return await selectVenues();
}

export async function getVenueById(id: string) {
  return await selectVenuesById(id);
}

export async function createVenue(payload: Record<string, unknown>) {
  return await insertVenues(payload);
}

export async function updateVenue(
  id: string,
  payload: Record<string, unknown>
) {
  return await updateVenuesById(id, payload);
}

export async function deleteVenue(id: string) {
  return await removeVenuesById(id);
}