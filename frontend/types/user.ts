export type Role = "user" | "admin";

export type User = {
  id: string;
  name: string;
  role: Role;
};

export type AuthResponse = {
  token: string;
  user: User;
};
