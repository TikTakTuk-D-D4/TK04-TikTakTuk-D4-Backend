import {
  insertEvents,
  removeEventsById,
  selectEvents,
  selectEventsById,
  updateEventsById as updateEventRepositoryById,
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

export async function updateEvents(
  id: string,
  payload: Record<string, unknown>
) {
  return updateEventRepositoryById(id, payload);
}

export async function deleteEventsById(id: string) {
  return removeEventsById(id);
}