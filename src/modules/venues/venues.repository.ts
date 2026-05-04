export async function selectVenues() {
  return [
    {
      id: "placeholder-id",
      module: "venues",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectVenuesById(id: string) {
  return {
    id,
    module: "venues",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertVenues(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "venues",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateVenuesById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "venues",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeVenuesById(id: string) {
  return {
    id,
    module: "venues",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
