import { API_URL } from "@/lib/config";
import type { AuthResponse, User } from "@/types/user";

const TOKEN_KEY = "token";
const USER_KEY = "user";

const isBrowser = () => typeof window !== "undefined";

/** Fired on this tab whenever the saved session changes. Other tabs get the native "storage" event. */
export const AUTH_CHANGE_EVENT = "jobsphere:auth-change";
const notifyAuthChange = () => window.dispatchEvent(new Event(AUTH_CHANGE_EVENT));

/** Raw saved user JSON; a stable string, so it can be used as a store snapshot. */
export const getUserSnapshot = (): string | null => (isBrowser() ? localStorage.getItem(USER_KEY) : null);

export const getToken = (): string | null => (isBrowser() ? localStorage.getItem(TOKEN_KEY) : null);

export const parseUser = (raw: string | null): User | null => {
  if (!raw || raw === "undefined") return null;
  try {
    return JSON.parse(raw) as User;
  } catch {
    return null;
  }
};

export const getUser = (): User | null => parseUser(getUserSnapshot());

const saveAuthData = ({ token, user }: AuthResponse) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  notifyAuthChange();
};

async function authRequest(path: string, body: Record<string, string>, fallbackError: string) {
  const res = await fetch(`${API_URL}/auth/${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.message || data.msg || fallbackError);
  }

  saveAuthData(data as AuthResponse);
  return (data as AuthResponse).user;
}

export const loginUser = (email: string, password: string) =>
  authRequest("login", { email, password }, "Login failed");

export const registerUser = (form: { name: string; email: string; password: string }) =>
  authRequest("register", form, "Registration failed");

/** Clears the saved session. The caller decides where to navigate next. */
export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
  notifyAuthChange();
};
