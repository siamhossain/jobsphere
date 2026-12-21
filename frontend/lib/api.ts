import { API_URL } from "@/lib/config";
import { getToken } from "@/lib/auth";
import type { Application, ApplicationInput, Job, JobFilters, JobInput } from "@/types/job";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  body?: unknown;
  /** Send the saved login token. Needed for admin-only routes. */
  auth?: boolean;
};

/**
 * Calls the API and returns `result.data`.
 * The backend answers `{ success, data }`, or `{ message }` / `{ msg }` on errors.
 */
async function request<T>(path: string, { body, auth, headers, ...init }: RequestOptions = {}): Promise<T> {
  const token = auth ? getToken() : null;

  const res = await fetch(`${API_URL}${path}`, {
    cache: "no-store",
    ...init,
    headers: {
      ...(body !== undefined && { "Content-Type": "application/json" }),
      ...(token && { Authorization: `Bearer ${token}` }),
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const result = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new ApiError(result.message || result.msg || `Request failed (${res.status})`, res.status);
  }

  return result.data as T;
}

function toQuery(filters: JobFilters = {}) {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(filters)) {
    if (value) params.append(key, value);
  }
  const query = params.toString();
  return query ? `?${query}` : "";
}

/* ---------- Jobs (public) ---------- */

export const getJobs = (filters: JobFilters = {}) => request<Job[]>(`/jobs${toQuery(filters)}`);

export const getJobById = (id: string) => request<Job>(`/jobs/${id}`);

export const getFeaturedJobs = () => request<Job[]>("/jobs/featured");

export const getLatestJobs = () => request<Job[]>("/jobs/latest");

/* ---------- Jobs (admin) ---------- */

export const createJob = (data: JobInput) => request<Job>("/jobs", { method: "POST", body: data, auth: true });

export const updateJob = (id: string, data: Partial<JobInput>) =>
  request<Job>(`/jobs/${id}`, { method: "PUT", body: data, auth: true });

export const deleteJob = (id: string) => request<void>(`/jobs/${id}`, { method: "DELETE", auth: true });

/* ---------- Applications ---------- */

export const applyToJob = (data: ApplicationInput) =>
  request<unknown>("/applications", { method: "POST", body: data, auth: true });

/** Admin only. Newest first; pass a job id to see one job's applicants. */
export const getApplications = (jobId?: string) =>
  request<Application[]>(`/applications${jobId ? `?job=${encodeURIComponent(jobId)}` : ""}`, { auth: true });
