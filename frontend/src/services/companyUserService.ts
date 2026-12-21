import api from "./api";
import type { CompanyUser } from "../types/companyUser";

export const getCompanyUsers = async (
    signal?: AbortSignal
): Promise<CompanyUser[]> => {
    const response = await api.get<CompanyUser[]>(
        "/company/users/",
        { signal }
    );

    return response.data;
};