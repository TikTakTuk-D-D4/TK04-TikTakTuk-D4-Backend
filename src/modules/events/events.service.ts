import {
  insertEvents,
  removeEventsById,
  selectEvents,
  selectEventsById,
  updateEventsById,
} from "./events.repository";

export async function getEvents() {
  return selectEvents();
}

export async function getEventsById(id: string) {
  return selectEventsById(id);
}

export async function createEvents(payload: Record<string, unknown>) {
  return insertEvents(payload);
}

export async function updateEventsById(
  id: string,
  payload: Record<string, unknown>
) {
  return updateEventsById(id, payload);
}

export async function deleteEventsById(id: string) {
  return removeEventsById(id);
}
