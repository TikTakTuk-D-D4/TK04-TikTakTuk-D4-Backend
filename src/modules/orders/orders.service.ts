import {
  type CreateOrderPayload,
  type OrderListQuery,
  type OrderScopeInput,
  type UpdateOrderPayload,
  insertOrders,
  removeOrdersById,
  selectOrders,
  selectOrdersById,
  updateOrdersById as updateOrdersByIdRepository,
} from "./orders.repository";

export async function getOrders(query: OrderListQuery = {}) {
  return selectOrders(query);
}

export async function getOrdersById(id: string, query: OrderScopeInput = {}) {
  return selectOrdersById(id, query);
}

export async function createOrders(payload: CreateOrderPayload) {
  return insertOrders(payload);
}

export async function updateOrdersById(id: string, payload: UpdateOrderPayload) {
  return updateOrdersByIdRepository(id, payload);
}

export async function deleteOrdersById(id: string, scope: OrderScopeInput = {}) {
  return removeOrdersById(id, scope);
}
