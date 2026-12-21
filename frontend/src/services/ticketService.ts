import api from "./api";
import type {CreateTicketRequest, Ticket} from "../types/ticket";

export const getTickets = async (
    signal?: AbortSignal
): Promise<Ticket[]> => {
    const response = await api.get<Ticket[]>("/tickets/", {
        signal,
    });

    return response.data;
};

export const createTicket = async (
    data: CreateTicketRequest
): Promise<Ticket> => {
    const response = await api.post<Ticket>("/tickets/", data);
    return response.data;
};