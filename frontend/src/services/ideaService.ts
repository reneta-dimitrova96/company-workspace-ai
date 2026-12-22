import api from "./api";
import type {CreateIdeaRequest, CreateIdeaResponse, Idea} from "../types/idea";

export const getIdeas = async (
    signal?: AbortSignal
): Promise<Idea[]> => {
    const response = await api.get<Idea[]>("/ideas/", {
        signal,
    });

    return response.data;
};

export const createIdea = async (
    formData: CreateIdeaRequest
): Promise<CreateIdeaResponse> => {
    const response = await api.post<CreateIdeaResponse>(
        "/ideas/",
        formData
    );
    return response.data;
}

export const voteForIdea = async (ideaId: number): Promise<void> => {
    await api.post(`/ideas/${ideaId}/vote/`);
};

export const removeIdeaVote = async (ideaId: number): Promise<void> => {
    await api.delete(`/ideas/${ideaId}/vote/`);
};