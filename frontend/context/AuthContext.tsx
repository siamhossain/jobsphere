"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { AUTH_CHANGE_EVENT, getUserSnapshot, logoutUser, parseUser } from "@/lib/auth";
import type { User } from "@/types/user";

type AuthContextValue = {
  user: User | null;
  /** True during server render and hydration, before the saved session can be read. */
  loading: boolean;
  isAdmin: boolean;
  /** Kept for existing callers; login and register already update the user. */
  updateUser: () => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(AUTH_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(AUTH_CHANGE_EVENT, onChange);
  };
}

const noopSubscribe = () => () => {};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const raw = useSyncExternalStore(subscribe, getUserSnapshot, () => null);
  const hydrated = useSyncExternalStore(noopSubscribe, () => true, () => false);

  const value = useMemo<AuthContextValue>(() => {
    const user = parseUser(raw);
    return {
      user,
      loading: !hydrated,
      isAdmin: user?.role === "admin",
      updateUser: () => {},
      logout: logoutUser,
    };
  }, [raw, hydrated]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}
