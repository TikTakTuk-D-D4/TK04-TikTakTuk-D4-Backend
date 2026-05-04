import {
  insertOrders,
  removeOrdersById,
  selectOrders,
  selectOrdersById,
  updateOrdersById,
} from "./orders.repository";

export async function getOrders() {
  return selectOrders();
}

export async function getOrdersById(id: string) {
  return selectOrdersById(id);
}

export async function createOrders(payload: Record<string, unknown>) {
  return insertOrders(payload);
}

export async function updateOrdersById(
  id: string,
  payload: Record<string, unknown>
) {
  return updateOrdersById(id, payload);
}

export async function deleteOrdersById(id: string) {
  return removeOrdersById(id);
}
