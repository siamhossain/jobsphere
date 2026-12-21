"use client";

import { useEffect, useState } from "react";
import { getApplications } from "@/lib/api";
import { useAdminError } from "@/components/admin/useAdminError";
import type { Application } from "@/types/job";

type State = { applications: Application[] | null; failed: boolean };

/**
 * Loads every application once, in the browser: the list needs the admin's
 * saved login token, which the server can't see. `applications` is null while
 * loading and after a failure.
 */
export function useApplications() {
  const handleError = useAdminError();
  const [state, setState] = useState<State>({ applications: null, failed: false });

  useEffect(() => {
    let active = true;
    getApplications().then(
      (applications) => active && setState({ applications, failed: false }),
      (error) => {
        if (!active) return;
        setState({ applications: null, failed: true });
        handleError(error, "load applications");
      },
    );
    return () => {
      active = false;
    };
  }, [handleError]);

  return { ...state, loading: !state.applications && !state.failed };
}

/** How many applications each job has, keyed by job id. */
export function countByJob(applications: Application[] | null) {
  const counts = new Map<string, number>();
  for (const app of applications ?? []) {
    if (app.job_id) counts.set(app.job_id._id, (counts.get(app.job_id._id) ?? 0) + 1);
  }
  return counts;
}

/** Only http(s) links are shown as links; anything else could run script. */
export function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}
