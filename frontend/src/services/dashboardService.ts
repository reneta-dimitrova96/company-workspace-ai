import api from "./api";
import type {DashboardStats} from "../types/dashboard";

export const getDashboardStats = async (
    signal?: AbortSignal
): Promise<DashboardStats> => {
    const response = await api.get<DashboardStats>("/dashboard/", {
        signal,
    });

    return response.data;
};
