/* ---------------- Users ---------------- */
export type UserRole = "Admin" | "Staff" | "Viewer";

export interface User {
  id: string;
  employee_id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

// For creating or updating users (no id)
export type UserCreate = Omit<User, "id">;
