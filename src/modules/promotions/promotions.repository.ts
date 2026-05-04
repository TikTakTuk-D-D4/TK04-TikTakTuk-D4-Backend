export async function selectPromotions() {
  return [
    {
      id: "placeholder-id",
      module: "promotions",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectPromotionsById(id: string) {
  return {
    id,
    module: "promotions",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertPromotions(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "promotions",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updatePromotionsById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "promotions",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removePromotionsById(id: string) {
  return {
    id,
    module: "promotions",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
