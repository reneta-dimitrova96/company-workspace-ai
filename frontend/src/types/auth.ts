export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  company_name: string;
  password: string;
}
export interface LoginResponse {
  access: string;
  refresh: string;
}

export interface RegisterResponse {
  created_user_id: number;
}

export type UserRole = "OWNER" | "ADMIN" | "EMPLOYEE";

export interface CurrentUser {
  id: number;
  username: string;
  email: string;
  role: UserRole;
  company: number | null;
}

export interface RefreshResponse {
  access: string;
}