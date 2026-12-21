"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { afterAuthPath } from "@/lib/redirect";

/**
 * Sends signed-in people on from the login and sign-up pages: right after they
 * submit the form, or straight away if they open the page while signed in.
 * Returns true while that is about to happen, so the form can step aside.
 */
export function useRedirectWhenSignedIn(redirect: string | null) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) router.replace(afterAuthPath(user.role, redirect));
  }, [user, loading, redirect, router]);

  return loading || Boolean(user);
}
