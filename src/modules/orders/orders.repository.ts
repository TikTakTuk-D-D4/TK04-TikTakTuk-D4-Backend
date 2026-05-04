export async function selectOrders() {
  return [
    {
      id: "placeholder-id",
      module: "orders",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectOrdersById(id: string) {
  return {
    id,
    module: "orders",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertOrders(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "orders",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateOrdersById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "orders",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeOrdersById(id: string) {
  return {
    id,
    module: "orders",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
