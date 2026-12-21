/** Base URL of the JobSphere API, including the /api prefix. */
export const API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000/api"
).replace(/\/+$/, "");

/** Public address of the site, for links in metadata, the sitemap and social previews. Set it in production. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");

export const SITE_NAME = "JobSphere";
export const SITE_DESCRIPTION =
  "Search open roles from teams that are hiring now, filter by category and location, and apply in minutes.";
