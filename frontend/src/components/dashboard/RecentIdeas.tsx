import {
    Alert,
    Box,
    Button,
    Chip,
    CircularProgress,
    Divider,
    List,
    ListItem,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {Link as RouterLink} from "react-router-dom";
import {Fragment, useEffect, useState} from "react";
import ThumbUpOutlinedIcon from "@mui/icons-material/ThumbUpOutlined";

import {getIdeas, voteForIdea, removeIdeaVote} from "../../services/ideaService";
import type {Idea, IdeaStatus} from "../../types/idea";

const statusLabels: Record<IdeaStatus, string> = {
    OPEN: "Open",
    IN_REVIEW: "In Review",
    APPROVED: "Approved",
    REJECTED: "Rejected",
};

const statusColors: Record<
    IdeaStatus,
    "default" | "info" | "success" | "error"
> = {
    OPEN: "default",
    IN_REVIEW: "info",
    APPROVED: "success",
    REJECTED: "error",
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

interface RecentIdeasProps {
    refreshKey: number;
}

const RecentIdeas = ({refreshKey}: RecentIdeasProps) => {
    const [ideas, setIdeas] = useState<Idea[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState(0);
    const [votingIdeaIds, setVotingIdeaIds] = useState<Set<number>>(
        () => new Set()
    );
    const [voteError, setVoteError] = useState<string | null>(null);

    useEffect(() => {
        const controller = new AbortController();

        getIdeas(controller.signal)
            .then((data) => {
                if (!controller.signal.aborted) {
                    const recentIdeas = [...data]
                        .sort(
                            (a, b) =>
                                Date.parse(b.created_at) -
                                Date.parse(a.created_at)
                        )
                        .slice(0, 5);

                    setIdeas(recentIdeas);
                    setError(null);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setError("Could not load recent ideas.");
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, [reloadKey, refreshKey]);

    const handleRetry = () => {
        setError(null);
        setLoading(true);
        setReloadKey((previous) => previous + 1);
    };

    const handleVote = async (idea: Idea) => {
        if (votingIdeaIds.has(idea.id)) return;

        setVotingIdeaIds((previous) => new Set(previous).add(idea.id));
        setVoteError(null);

        try {
            if (idea.has_voted) {
                await removeIdeaVote(idea.id);
            } else {
                await voteForIdea(idea.id);
            }

            setIdeas((previous) =>
                previous.map((item) =>
                    item.id === idea.id
                        ? {
                            ...item,
                            has_voted: !item.has_voted,
                            votes_count: item.votes_count + (item.has_voted ? -1 : 1),
                        }
                        : item
                )
            );
        } catch {
            setVoteError("Could not update vote. Please try again.");
        } finally {
            setVotingIdeaIds((previous) => {
                const next = new Set(previous);
                next.delete(idea.id);
                return next;
            });
        }
    };

    return (
        <Paper variant="outlined" sx={{borderRadius: 3, p: 3, mt: 3}}>
            <Stack
                direction="row"
                spacing={2}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Typography variant="h6" component="h2">
                    Recent Ideas
                </Typography>

                <Button
                    component={RouterLink}
                    to="/ideas"
                    variant="outlined"
                    size="small"
                >
                    View All
                </Button>
            </Stack>
            {voteError && (
                <Alert severity="error" sx={{mt: 2}}>
                    {voteError}
                </Alert>
            )}
            {loading ? (
                <Box sx={{display: "flex", justifyContent: "center", py: 4}}>
                    <CircularProgress size={28} aria-label="Loading ideas"/>
                </Box>
            ) : error ? (
                <Alert
                    severity="error"
                    sx={{mt: 2}}
                    action={
                        <Button
                            color="inherit"
                            size="small"
                            onClick={handleRetry}
                        >
                            Retry
                        </Button>
                    }
                >
                    {error}
                </Alert>
            ) : ideas.length === 0 ? (
                <Typography color="text.secondary" sx={{py: 3}}>
                    No ideas yet.
                </Typography>
            ) : (
                <List disablePadding sx={{mt: 2}}>
                    {ideas.map((idea, index) => (
                        <Fragment key={idea.id}>
                            <ListItem
                                disableGutters
                                sx={{
                                    py: 2,
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                    gap: 2,
                                }}
                            >
                                <Box sx={{flex: 1, minWidth: 0}}>
                                    <Typography
                                        variant="subtitle1"
                                        component="h3"
                                        sx={{overflowWrap: "anywhere", fontWeight: 600}}
                                    >
                                        {idea.title}
                                    </Typography>

                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        User #{idea.created_by} · {formatDate(idea.created_at)}
                                    </Typography>
                                </Box>

                                <Stack
                                    direction="row"
                                    spacing={2}
                                    sx={{alignItems: "center"}}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={0.5}
                                        sx={{alignItems: "center"}}
                                    >
                                        <Button
                                            size="small"
                                            variant={idea.has_voted ? "contained" : "outlined"}
                                            startIcon={<ThumbUpOutlinedIcon/>}
                                            disabled={votingIdeaIds.has(idea.id)}
                                            onClick={() => void handleVote(idea)}
                                            aria-label={
                                                idea.has_voted
                                                    ? `Remove vote for ${idea.title}`
                                                    : `Vote for ${idea.title}`
                                            }
                                            aria-pressed={idea.has_voted}
                                            sx={{
                                                borderRadius: 2,
                                                textTransform: "none",
                                                boxShadow: "none",
                                            }}
                                        >
                                            {idea.votes_count}
                                        </Button>
                                    </Stack>

                                    <Chip
                                        label={statusLabels[idea.status]}
                                        color={statusColors[idea.status]}
                                        variant="outlined"
                                        size="small"
                                    />
                                </Stack>
                            </ListItem>

                            {index < ideas.length - 1 && (
                                <Divider component="li"/>
                            )}
                        </Fragment>
                    ))}
                </List>
            )}
        </Paper>)
}

export default RecentIdeas;