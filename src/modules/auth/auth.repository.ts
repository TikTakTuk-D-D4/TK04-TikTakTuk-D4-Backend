export async function selectUserByUsername(username: string) {
  return {
    id: "placeholder-user-id",
    username,
    role: "customer",
    message: "Replace this with SELECT user by username using raw SQL.",
  };
}

export async function insertUser(payload: {
  username: string;
  password: string;
  role: string;
  name?: string;
}) {
  return {
    id: "placeholder-created-user-id",
    ...payload,
    message:
      "Replace this with INSERT user using raw SQL. Let PostgreSQL trigger validate username.",
  };
}

export async function selectCurrentUserPlaceholder() {
  return {
    id: "placeholder-user-id",
    username: "demo_user",
    role: "customer",
  };
}
