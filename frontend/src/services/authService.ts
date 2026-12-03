import api, {publicApi} from "./api";
import type {CurrentUser, LoginRequest, LoginResponse, RegisterRequest, RegisterResponse} from "../types/auth";

export const login = async (
    credentials: LoginRequest
): Promise<LoginResponse> => {
    const response = await publicApi.post<LoginResponse>(
        "/auth/login/",
        credentials
    );

    return response.data;
};

export const register = async (
    formData: RegisterRequest
): Promise<RegisterResponse> => {
    const response = await publicApi.post<RegisterResponse>(
        "/auth/register/",
        formData
    );
    return response.data;
}

export const getCurrentUser = async (): Promise<CurrentUser> => {
    const response = await api.get<CurrentUser>("/auth/me/");

    return response.data;
};