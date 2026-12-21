export type Job = {
  _id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  description: string;
  featured?: boolean;
  /** Not stored by the backend yet; added with the job-model update. */
  type?: string;
  createdAt?: string;
  updatedAt?: string;
};

/** Fields an admin sends when creating or editing a job. */
export type JobInput = Pick<Job, "title" | "company" | "location" | "category" | "description"> & {
  featured?: boolean;
};

export type JobFilters = {
  search?: string;
  location?: string;
  category?: string;
};

export type JobSort = "newest" | "oldest" | "title";

/** Everything the /jobs page reads from the URL. */
export type JobSearchParams = JobFilters & {
  sort?: JobSort;
  /** "1" shows featured jobs only. */
  featured?: string;
};

export type ApplicationInput = {
  job_id: string;
  name: string;
  email: string;
  resume_link: string;
  cover_note?: string;
};

/** A job as it appears inside an application: just enough to label it. */
export type ApplicationJob = Pick<Job, "_id" | "title" | "company" | "location">;

export type Application = Omit<ApplicationInput, "job_id"> & {
  _id: string;
  /** The job applied to, or null if it has since been deleted. */
  job_id: ApplicationJob | null;
  createdAt: string;
  updatedAt: string;
};
