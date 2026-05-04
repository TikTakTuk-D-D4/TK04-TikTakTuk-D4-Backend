export async function selectTicketCategories() {
  return [
    {
      id: "placeholder-id",
      module: "ticket categories",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectTicketCategoriesById(id: string) {
  return {
    id,
    module: "ticket categories",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertTicketCategories(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "ticket categories",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateTicketCategoriesById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "ticket categories",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeTicketCategoriesById(id: string) {
  return {
    id,
    module: "ticket categories",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
