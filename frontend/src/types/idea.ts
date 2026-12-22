export type IdeaStatus = "OPEN" | "IN_REVIEW" | "APPROVED" | "REJECTED";

export interface Idea {
    id: number;
    company: number;
    created_by: number;
    title: string;
    description: string;
    status: IdeaStatus;
    created_at: string;
    updated_at: string;
    votes_count: number
    has_voted: boolean;
}

export interface CreateIdeaRequest {
    title: string;
    description: string;
}

export interface CreateIdeaResponse {
    id: number;
    company: number;
    created_by: number;
    title: string;
    description: string;
    status: IdeaStatus;
    created_at: string;
    updated_at: string
}