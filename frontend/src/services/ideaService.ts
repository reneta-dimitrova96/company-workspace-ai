import api from "./api";
import type {Idea} from "../types/idea";

export const getIdeas = async (
    signal?: AbortSignal
): Promise<Idea[]> => {
    const response = await api.get<Idea[]>("/ideas/", {
        signal,
    });

    return response.data;
};
