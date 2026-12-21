"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ApiError } from "@/lib/api";
import { logoutUser } from "@/lib/auth";

/**
 * Turns a failed admin request into the right message. An expired login (401)
 * signs the person out and sends them to log in again, then back here.
 */
export function useAdminError() {
  const router = useRouter();

  return useCallback(
    (error: unknown, action: string) => {
      if (error instanceof ApiError && error.status === 401) {
        logoutUser();
        toast.error("Your session has expired", { description: "Please log in again." });
        router.push("/login?redirect=/admin");
        return;
      }
      if (error instanceof ApiError && error.status === 403) {
        toast.error("Only admins can do that");
        return;
      }
      toast.error(`Couldn't ${action}`, {
        description: error instanceof Error ? error.message : "Please try again in a moment.",
      });
    },
    [router],
  );
}
