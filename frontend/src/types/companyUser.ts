import type { CurrentUser } from "./auth";

export interface CompanyUser {
    id: number;
    username: string;
    email: string;
    role: CurrentUser["role"];
}