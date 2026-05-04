import {
  insertPromotions,
  removePromotionsById,
  selectPromotions,
  selectPromotionsById,
  updatePromotionsById,
} from "./promotions.repository";

export async function getPromotions() {
  return selectPromotions();
}

export async function getPromotionsById(id: string) {
  return selectPromotionsById(id);
}

export async function createPromotions(payload: Record<string, unknown>) {
  return insertPromotions(payload);
}

export async function updatePromotionsById(
  id: string,
  payload: Record<string, unknown>
) {
  return updatePromotionsById(id, payload);
}

export async function deletePromotionsById(id: string) {
  return removePromotionsById(id);
}
