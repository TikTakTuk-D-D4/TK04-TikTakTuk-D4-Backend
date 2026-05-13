import {
  insertTickets,
  removeTicketsById,
  selectTickets,
  selectTicketsById,
  updateTicketsById as updateTicketsByIdRepository,
} from "./tickets.repository";

export async function getTickets() {
  return selectTickets();
}

export async function getTicketsById(id: string) {
  return selectTicketsById(id);
}

export async function createTickets(payload: Record<string, unknown>) {
  return insertTickets(payload);
}

export async function updateTicketsById(
  id: string,
  payload: Record<string, unknown>
) {
  return updateTicketsByIdRepository(id, payload);
}

export async function deleteTicketsById(id: string) {
  return removeTicketsById(id);
}
