export async function selectSeats() {
  return [
    {
      id: "placeholder-id",
      module: "seats",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectSeatsById(id: string) {
  return {
    id,
    module: "seats",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertSeats(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "seats",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateSeatsById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "seats",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeSeatsById(id: string) {
  return {
    id,
    module: "seats",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
