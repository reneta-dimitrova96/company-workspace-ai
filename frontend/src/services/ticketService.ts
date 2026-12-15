import api from "./api";
import type { Ticket } from "../types/ticket";

export const getTickets = async (
    signal?: AbortSignal
): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>("/tickets/", {
        signal,
    });

    return response.data;
};
