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

export type ApplicationInput = {
  job_id: string;
  name: string;
  email: string;
  resume_link: string;
  cover_note?: string;
};
