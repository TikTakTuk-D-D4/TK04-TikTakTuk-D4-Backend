export async function selectArtists() {
  return [
    {
      id: "placeholder-id",
      module: "artists",
      message: "Replace this with SELECT query using raw SQL.",
    },
  ];
}

export async function selectArtistsById(id: string) {
  return {
    id,
    module: "artists",
    message: "Replace this with SELECT by ID query using raw SQL.",
  };
}

export async function insertArtists(payload: Record<string, unknown>) {
  return {
    id: "placeholder-created-id",
    ...payload,
    module: "artists",
    message: "Replace this with INSERT query using raw SQL.",
  };
}

export async function updateArtistsById(
  id: string,
  payload: Record<string, unknown>
) {
  return {
    id,
    ...payload,
    module: "artists",
    message: "Replace this with UPDATE query using raw SQL.",
  };
}

export async function removeArtistsById(id: string) {
  return {
    id,
    module: "artists",
    message: "Replace this with DELETE query using raw SQL.",
  };
}
