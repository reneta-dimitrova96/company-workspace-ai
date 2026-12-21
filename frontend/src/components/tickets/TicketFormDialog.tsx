import {
    Alert,
    Box,
    Button,
    Chip,
    Dialog, DialogActions,
    DialogContent,
    DialogTitle,
    IconButton, MenuItem,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import {useFormik} from "formik";
import AssignmentOutlinedIcon from '@mui/icons-material/AssignmentOutlined';
import CloseIcon from "@mui/icons-material/Close";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import type { CurrentUser } from "../../types/auth";
import type { CompanyUser } from "../../types/companyUser";
import { getCompanyUsers } from "../../services/companyUserService";
import {ticketValidationSchema} from "./ticketValidation";
import {createTicket} from "../../services/ticketService";
import type {CreateTicketRequest} from "../../types/ticket";

interface TicketFormDialogProps {
    open: boolean;
    onClose: () => void;
    onCreated: () => void;
}

const TicketFormDialog = ({open, onClose, onCreated}: TicketFormDialogProps) => {
    const { currentUser } = useOutletContext<{ currentUser: CurrentUser }>();

    const canAssign =
        currentUser.role === "OWNER" || currentUser.role === "ADMIN";

    const [companyUsers, setCompanyUsers] = useState<CompanyUser[]>([]);
    const [usersLoading, setUsersLoading] = useState(true);
    const [usersError, setUsersError] = useState(false);

    const formik = useFormik<CreateTicketRequest>({
        initialValues: {
            title: "",
            description: "",
            priority: "MEDIUM",
            assigned_to: null,
        },
        validationSchema: ticketValidationSchema,
        onSubmit: async (values, {resetForm, setStatus}) => {
            setStatus(null);

            try {
                await createTicket({
                    title: values.title.trim(),
                    description: values.description.trim(),
                    priority: values.priority,
                    ...(canAssign && { assigned_to: values.assigned_to }),
                });

                resetForm();
                setCompanyUsers([]);
                setUsersLoading(true);
                setUsersError(false);
                onClose();
                onCreated();
            } catch {
                setStatus("Could not create ticket. Please try again.");
            }
        },
    });

    const handleClose = () => {
        if (formik.isSubmitting) return;

        formik.resetForm();
        setCompanyUsers([]);
        setUsersLoading(true);
        setUsersError(false);
        onClose();
    };

    useEffect(() => {
        if (!open || !canAssign) return;

        const controller = new AbortController();

        getCompanyUsers(controller.signal)
            .then((users) => {
                if (!controller.signal.aborted) {
                    setCompanyUsers(users);
                }
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setUsersError(true);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setUsersLoading(false);
                }
            });

        return () => controller.abort();
    }, [open, canAssign]);

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-describedby="create-ticket-dialog-description"
            aria-labelledby="create-ticket-dialog-title"
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 3,
                        maxWidth: "450px",
                    }
                }
            }}>
            <DialogTitle
                id="create-ticket-dialog-title"
                sx={{px: 3, py: 2.5}}
            >
                <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                    <Box
                        sx={{
                            display: "flex",
                            p: 1,
                            borderRadius: 2,
                            backgroundColor: "action.hover",
                            color: "primary.main",
                        }}
                    >
                        <AssignmentOutlinedIcon/>
                    </Box>

                    <Box sx={{flex: 1, minWidth: 0}}>
                        <Typography variant="h6" component="span">
                            Create New Ticket
                        </Typography>

                        <Typography id="create-ticket-dialog-description" variant="body2" color="text.secondary">
                            Share your ticket with the team
                        </Typography>
                    </Box>

                    <IconButton
                        aria-label="Close create ticket dialog"
                        onClick={handleClose}
                        size="small"
                        disabled={formik.isSubmitting}
                    >
                        <CloseIcon fontSize="small"/>
                    </IconButton>
                </Stack>
            </DialogTitle>
            <DialogContent dividers
                           sx={{
                               px: {xs: 2, sm: 5.5},
                               py: 2.5,
                           }}>
                {formik.status && (
                    <Alert severity="error" sx={{mb: 2}}>
                        {formik.status}
                    </Alert>
                )}
                <form id="ticket-form" onSubmit={formik.handleSubmit} noValidate>
                    <Stack spacing={2}>
                        <TextField
                            required
                            id="title"
                            name="title"
                            label="Title"
                            placeholder="Enter a short, descriptive title"
                            fullWidth
                            size="small"
                            variant="outlined"
                            value={formik.values.title}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(formik.touched.title && formik.errors.title)}
                            helperText={formik.touched.title ? formik.errors.title : ""}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                },
                            }}
                        />
                        <TextField
                            required
                            multiline
                            rows={3}
                            id="description"
                            name="description"
                            label="Description"
                            placeholder="Describe the task or issue..."
                            fullWidth
                            size="small"
                            variant="outlined"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(formik.touched.description && formik.errors.description)}
                            helperText={formik.touched.description ? formik.errors.description : ""}
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                },
                            }}
                        />
                        <TextField
                            select
                            id="priority"
                            label="Priority"
                            name="priority"
                            size="small"
                            fullWidth
                            value={formik.values.priority}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={Boolean(formik.touched.priority && formik.errors.priority)}
                            helperText={formik.touched.priority ? formik.errors.priority : ""}
                        >
                            <MenuItem value="LOW">Low</MenuItem>
                            <MenuItem value="MEDIUM">Medium</MenuItem>
                            <MenuItem value="HIGH">High</MenuItem>
                        </TextField>
                        {canAssign && (
                            <TextField
                                select
                                name="assigned_to"
                                label="Assigned To"
                                size="small"
                                fullWidth
                                value={formik.values.assigned_to ?? ""}
                                onChange={(event) => {
                                    void formik.setFieldValue(
                                        "assigned_to",
                                        event.target.value === ""
                                            ? null
                                            : Number(event.target.value)
                                    );
                                }}
                                disabled={usersLoading || usersError}
                                error={usersError}
                                helperText={usersError ? "Could not load company users." : ""}
                            >
                                <MenuItem value="">Unassigned</MenuItem>

                                {companyUsers.map((user) => (
                                    <MenuItem key={user.id} value={user.id}>
                                        {user.username}
                                    </MenuItem>
                                ))}
                            </TextField>
                        )}
                        <Stack
                            direction="row"
                            useFlexGap
                            spacing={1}
                            sx={{flexWrap: "wrap", rowGap: 1, alignItems: "center"}}
                        >
                            <Chip
                                label="OPEN"
                                size="small"
                                variant="outlined"
                                color="primary"
                            />

                            <Typography variant="caption" color="text.secondary">
                                New tickets start with Open status
                            </Typography>
                        </Stack>
                    </Stack>
                </form>
            </DialogContent>
            <DialogActions
                sx={{
                    px: {xs: 2, sm: 5.5},
                    pt: 1.5,
                    pb: 3,
                    gap: 1,
                    flexDirection: {
                        xs: "column-reverse",
                        sm: "row",
                    },
                    justifyContent: "flex-end",
                }}
                disableSpacing>
                <Button onClick={handleClose}
                        disabled={formik.isSubmitting}
                        color="inherit"
                        variant="outlined"
                        sx={{
                            borderRadius: 2,
                            px: 3,
                            textTransform: "none",
                            boxShadow: "none",
                            width: {xs: "100%", sm: "auto"},
                        }}>Cancel</Button>
                <Button
                    form="ticket-form"
                    type="submit"
                    variant="contained"
                    disabled={formik.isSubmitting}
                    color="success"
                    sx={{
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                        boxShadow: "none",
                        width: {xs: "100%", sm: "auto"},
                        "&:hover": {
                            boxShadow: "none",
                        }
                    }}
                >
                    {formik.isSubmitting ? "Creating..." : "Create Ticket"}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default TicketFormDialog;