import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    CardActionArea,
    CircularProgress,
    Grid,
    Stack,
    Typography, Snackbar
} from "@mui/material";
import {useEffect, useState} from "react";
import TicketsOverview from "../../components/dashboard/TicketsOverview";
import {getDashboardStats} from "../../services/dashboardService";
import type {DashboardStats} from "../../types/dashboard";
import type {TicketStatus} from "../../types/ticket";
import RecentIdeas from "../../components/dashboard/RecentIdeas";
import IdeaFormDialog from "../../components/ideas/IdeaFormDialog.tsx";
import TicketFormDialog from "../../components/tickets/TicketFormDialog";

const DashboardPage = () => {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTicketStatus, setActiveTicketStatus] =
        useState<TicketStatus>("OPEN");
    const [ideaDialogOpen, setIdeaDialogOpen] = useState(false);
    const [ideasRefreshKey, setIdeasRefreshKey] = useState(0);
    const [snackbarOpen, setSnackbarOpen] = useState(false);
    const [ticketDialogOpen, setTicketDialogOpen] = useState(false);
    const [ticketsRefreshKey, setTicketsRefreshKey] = useState(0);

    const handleIdeaCreated = () => {
        setError(null);
        setLoading(true);
        setIdeasRefreshKey((previous) => previous + 1);
        setSnackbarOpen(true)
    };

    useEffect(() => {
        const controller = new AbortController();

        getDashboardStats(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) {
                    setStats(data);
                    setError(null);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError("Could not load dashboard statistics.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [ideasRefreshKey, ticketsRefreshKey]);

    const handleTicketCreated = () => {
        setActiveTicketStatus("OPEN");
        setTicketsRefreshKey((previous) => previous + 1);
    };

    return (<Box>
        <Stack direction={{xs: "column", sm: "row"}}
               spacing={2}
               sx={{
                   justifyContent: "space-between",
                   alignItems: {xs: "stretch", sm: "center"}
               }}>
            <div>
                <Typography variant="h5" component="h1">
                    Workspace Overview
                </Typography>
                <Typography>
                    Tickets, ideas and team activity
                </Typography>
            </div>
            <Stack direction="row" spacing={2}>
                <Button variant="contained" size="small" onClick={() => setTicketDialogOpen(true)}>
                    + New Ticket
                </Button>
                <Button variant="outlined" size="small" onClick={() => setIdeaDialogOpen(true)}>
                    + New Idea
                </Button>
            </Stack>
        </Stack>
        {loading && <CircularProgress size={24}/>}

        {error && (
            <Alert severity="error" sx={{mt: 2}}>
                {error}
            </Alert>
        )}
        <Grid container rowSpacing={2} columnSpacing={{xs: 1, sm: 2, md: 3}} sx={{mt: 3}}>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 3,
                        height: "100%",
                        borderColor: activeTicketStatus === "OPEN" ? "primary.main" : "divider"
                    }}
                >
                    <CardActionArea
                        onClick={() => setActiveTicketStatus("OPEN")}
                        sx={{height: "100%"}}
                        aria-pressed={activeTicketStatus === "OPEN"}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Open Tickets
                            </Typography>
                            <Typography variant="h4">
                                {stats?.tickets.open ?? "—"}
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 3,
                        height: "100%",
                        borderColor: activeTicketStatus === "IN_PROGRESS" ? "primary.main" : "divider"
                    }}
                >
                    <CardActionArea
                        onClick={() => setActiveTicketStatus("IN_PROGRESS")}
                        sx={{height: "100%"}}
                        aria-pressed={activeTicketStatus === "IN_PROGRESS"}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                In Progress
                            </Typography>
                            <Typography variant="h4">
                                {stats?.tickets.in_progress ?? "—"}
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{
                        borderRadius: 3,
                        height: "100%",
                        borderColor: activeTicketStatus === "DONE" ? "primary.main" : "divider"
                    }}
                >
                    <CardActionArea
                        onClick={() => setActiveTicketStatus("DONE")}
                        sx={{height: "100%"}}
                        aria-pressed={activeTicketStatus === "DONE"}
                    >
                        <CardContent>
                            <Typography variant="h6">
                                Completed
                            </Typography>
                            <Typography variant="h4">
                                {stats?.tickets.done ?? "—"}
                            </Typography>
                        </CardContent>
                    </CardActionArea>
                </Card>
            </Grid>
            <Grid size={{xs: 12, sm: 6}}>
                <Card
                    variant="outlined"
                    sx={{borderRadius: 3, height: "100%"}}
                >
                    <CardContent>
                        <Typography variant="h6">
                            Ideas in Review
                        </Typography>
                        <Typography variant="h4">
                            {stats?.ideas.in_review ?? "—"}
                        </Typography>
                    </CardContent>
                </Card>
            </Grid>
        </Grid>
        <TicketsOverview
            activeStatus={activeTicketStatus}
            onStatusChange={setActiveTicketStatus}
            refreshKey={ticketsRefreshKey}
        />
        <RecentIdeas refreshKey={ideasRefreshKey}/>
        <IdeaFormDialog
            open={ideaDialogOpen}
            onClose={() => setIdeaDialogOpen(false)}
            onCreated={handleIdeaCreated}
        />
        <TicketFormDialog
            open={ticketDialogOpen}
            onClose={() => setTicketDialogOpen(false)}
            onCreated={handleTicketCreated}
        />
        <Snackbar
            open={snackbarOpen}
            autoHideDuration={4000}
            onClose={() => setSnackbarOpen(false)}
            anchorOrigin={{vertical: "bottom", horizontal: "right"}}
        >
            <Alert
                severity="success"
                variant="filled"
                onClose={() => setSnackbarOpen(false)}
            >
                Idea created successfully!
            </Alert>
        </Snackbar>
    </Box>)
}

export default DashboardPage;