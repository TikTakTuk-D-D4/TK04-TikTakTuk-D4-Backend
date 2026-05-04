export async function selectEvents() {
  return [
    {
      id: "placeholder-id",
      module: "events",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectEventsById(id: string) {
  return {
    id,
    module: "events",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertEvents(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "events",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateEventsById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "events",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeEventsById(id: string) {
  return {
    id,
    module: "events",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
