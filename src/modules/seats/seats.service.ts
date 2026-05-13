import {
  insertSeats,
  removeSeatsById,
  selectSeats,
  selectSeatsById,
  updateSeatsById as updateSeatsByIdRepository,
} from "./seats.repository";

export async function getSeats() {
  return selectSeats();
}

export async function getSeatsById(id: string) {
  return selectSeatsById(id);
}

export async function createSeats(payload: Record<string, unknown>) {
  return insertSeats(payload);
}

export async function updateSeatsById(
  id: string,
  payload: Record<string, unknown>
) {
  return updateSeatsByIdRepository(id, payload);
}

export async function deleteSeatsById(id: string) {
  return removeSeatsById(id);
}
