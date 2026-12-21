export type TicketStatus = "OPEN" | "IN_PROGRESS" | "DONE";

export type TicketPriority = "LOW" | "MEDIUM" | "HIGH";

export interface Ticket {
    id: number;
    title: string;
    status: TicketStatus;
    priority: TicketPriority;
    assigned_to: number | null;
    updated_at: string;
}

export interface CreateTicketRequest {
    title: string;
    description: string;
    priority: TicketPriority;
    assigned_to?: number | null;
}