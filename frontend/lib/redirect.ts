/**
 * Where to send someone after they log in or sign up.
 * Only paths on this site are allowed, so a link like /login?redirect=https://evil.example
 * can't send people elsewhere.
 */
export function safeRedirect(value: string | string[] | undefined | null): string | null {
  const path = Array.isArray(value) ? value[0] : value;
  if (!path || !path.startsWith("/") || path.startsWith("//") || path.startsWith("/\\")) return null;
  if (path.startsWith("/login") || path.startsWith("/register")) return null;
  return path;
}

/** Admins land on their dashboard unless they were heading somewhere specific. */
export const afterAuthPath = (role: string, redirect: string | null) =>
  redirect ?? (role === "admin" ? "/admin" : "/");

/** Keeps ?redirect= when moving between the login and sign-up pages. */
export const withRedirect = (path: string, redirect: string | null) =>
  redirect ? `${path}?redirect=${encodeURIComponent(redirect)}` : path;
