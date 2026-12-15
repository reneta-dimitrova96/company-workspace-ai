export interface DashboardStats {
    tickets: {
        total: number;
        open: number;
        in_progress: number;
        done: number
    },
    ideas: {
        total: number;
        open: number;
        in_review: number;
        approved: number;
        rejected: number
    },
    users: {
        total: number
    }
}