/** Base URL of the JobSphere API, including the /api prefix. */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api"
).replace(/\/+$/, "");
