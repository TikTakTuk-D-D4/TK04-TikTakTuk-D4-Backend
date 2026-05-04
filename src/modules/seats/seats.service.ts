import {
  insertSeats,
  removeSeatsById,
  selectSeats,
  selectSeatsById,
  updateSeatsById,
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
  return updateSeatsById(id, payload);
}

export async function deleteSeatsById(id: string) {
  return removeSeatsById(id);
}
