import {useEffect, useMemo, useState} from "react";
import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Paper,
    Stack,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Tabs,
    Typography,
} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";

import {getTickets} from "../../services/ticketService";
import type {
    Ticket,
    TicketPriority,
    TicketStatus,
} from "../../types/ticket";

const ticketTabs: { label: string; value: TicketStatus }[] = [
    {label: "Open", value: "OPEN"},
    {label: "In Progress", value: "IN_PROGRESS"},
    {label: "Done", value: "DONE"},
];

const priorityColors: Record<
    TicketPriority,
    "error" | "warning" | "default"
> = {
    HIGH: "error",
    MEDIUM: "warning",
    LOW: "default",
};

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
});

const formatDate = (value: string): string => {
    const date = new Date(value);

    return Number.isNaN(date.getTime())
        ? "—"
        : dateFormatter.format(date);
};

interface TicketsOverviewProps {
    activeStatus: TicketStatus;
    onStatusChange: (status: TicketStatus) => void;
    refreshKey: number;
}

const TicketsOverview = ({
                             activeStatus,
                             onStatusChange,
                             refreshKey
                         }: TicketsOverviewProps) => {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        getTickets(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) {
                    setTickets(data);
                    setLoading(false);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError("Could not load tickets.");
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [reloadKey, refreshKey]);

    const filteredTickets = useMemo(() => {
        return tickets
            .filter((ticket) => ticket.status === activeStatus)
            .sort(
                (a, b) =>
                    Date.parse(b.updated_at) -
                    Date.parse(a.updated_at)
            );
    }, [tickets, activeStatus]);

    const handleRetry = () => {
        setLoading(true);
        setError(null);
        setReloadKey((previous) => previous + 1);
    };

    return (
        <Paper
            variant="outlined"
            sx={{borderRadius: 3, p: {xs: 2, sm: 3}, mt: 3}}
        >
            <Stack
                direction="row"
                spacing={2}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography variant="h6" component="h2">
                    Tickets Overview
                </Typography>

                <Button
                    component={RouterLink}
                    to={`/tickets?status=${activeStatus}`}
                    variant="outlined"
                    size="small"
                >
                    View All
                </Button>
            </Stack>

            <Tabs
                value={activeStatus}
                onChange={(_, value: TicketStatus) =>
                    onStatusChange(value)
                }
                variant="scrollable"
                scrollButtons="auto"
                aria-label="Ticket status"
                sx={{mt: 2}}
            >
                {ticketTabs.map((tab) => (
                    <Tab
                        key={tab.value}
                        value={tab.value}
                        label={`${tab.label} (${
                            tickets.filter(
                                (ticket) => ticket.status === tab.value
                            ).length
                        })`}
                    />
                ))}
            </Tabs>

            {loading ? (
                <Box sx={{display: "flex", justifyContent: "center", py: 5}}>
                    <CircularProgress size={28} aria-label="Loading tickets"/>
                </Box>
            ) : error ? (
                <Alert
                    severity="error"
                    sx={{mt: 2}}
                    action={
                        <Button color="inherit" size="small" onClick={handleRetry}>
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            ) : filteredTickets.length === 0 ? (
                <Typography color="text.secondary" sx={{py: 3}}>
                    No tickets with this status.
                </Typography>
            ) : (
                <TableContainer sx={{mt: 2, maxHeight: 400}}>
                    <Table
                        size="small"
                        stickyHeader
                        sx={{minWidth: 560}}
                        aria-label="Tickets overview"
                    >
                        <TableHead>
                            <TableRow>
                                <TableCell>Title</TableCell>
                                <TableCell>Priority</TableCell>
                                <TableCell>Assigned To</TableCell>
                                <TableCell>Updated At</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {filteredTickets.map((ticket) => (
                                <TableRow hover key={ticket.id}>
                                    <TableCell>
                                        {ticket.title}
                                    </TableCell>

                                    <TableCell>
                                        <Chip
                                            label={ticket.priority}
                                            color={priorityColors[ticket.priority]}
                                            size="small"
                                            variant="outlined"
                                        />
                                    </TableCell>

                                    <TableCell>
                                        {ticket.assigned_to === null
                                            ? "Unassigned"
                                            : `User #${ticket.assigned_to}`}
                                    </TableCell>

                                    <TableCell>
                                        {formatDate(ticket.updated_at)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Paper>
    );
};

export default TicketsOverview;
