import {
  insertUser,
  selectUserByUsername,
  selectCurrentUserPlaceholder,
} from "./auth.repository";

type LoginPayload = {
  username: string;
  password: string;
};

type RegisterPayload = {
  username: string;
  password: string;
  role: string;
  name?: string;
};

export async function login(payload: LoginPayload) {
  const user = await selectUserByUsername(payload.username);

  return {
    message: "Login endpoint is ready. Replace placeholder logic with real password check.",
    user,
  };
}

export async function register(payload: RegisterPayload) {
  return insertUser(payload);
}

export async function getCurrentUser() {
  return selectCurrentUserPlaceholder();
}

export async function logout() {
  return {
    message: "Logout successful",
  };
}
