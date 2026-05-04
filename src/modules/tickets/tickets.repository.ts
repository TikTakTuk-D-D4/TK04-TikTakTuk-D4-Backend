export async function selectTickets() {
  return [
    {
      id: "placeholder-id",
      module: "tickets",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectTicketsById(id: string) {
  return {
    id,
    module: "tickets",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertTickets(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "tickets",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateTicketsById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "tickets",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeTicketsById(id: string) {
  return {
    id,
    module: "tickets",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
