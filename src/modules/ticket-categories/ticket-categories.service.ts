import {
  insertTicketCategories,
  removeTicketCategoriesById,
  selectTicketCategories,
  selectTicketCategoriesById,
  updateTicketCategoriesById,
} from "./ticket-categories.repository";

export async function getTicketCategories() {
  return selectTicketCategories();
}

export async function getTicketCategoriesById(id: string) {
  return selectTicketCategoriesById(id);
}

export async function createTicketCategories(payload: Record<string, unknown>) {
  return insertTicketCategories(payload);
}

export async function updateTicketCategoriesById(
  id: string,
  payload: Record<string, unknown>
) {
  return updateTicketCategoriesById(id, payload);
}

export async function deleteTicketCategoriesById(id: string) {
  return removeTicketCategoriesById(id);
}
