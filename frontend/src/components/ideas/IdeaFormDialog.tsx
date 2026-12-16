import {
    Alert,
    Box,
    Button, Chip,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle, IconButton,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import {useFormik} from "formik";
import {ideaValidationSchema} from "./ideaValidation";
import {createIdea} from "../../services/ideaService";
import LightbulbOutlinedIcon from "@mui/icons-material/LightbulbOutlined";
import CloseIcon from "@mui/icons-material/Close";

interface IdeaFormDialogProps {
    open: boolean;
    onClose: () => void;
    onCreated: () => void;
}

const IdeaFormDialog = ({open, onClose, onCreated}: IdeaFormDialogProps) => {
    const formik = useFormik({
        initialValues: {
            title: "",
            description: "",
        },

        validationSchema: ideaValidationSchema,

        onSubmit: async (values, {resetForm, setStatus}) => {
            setStatus(null);

            try {
                await createIdea({
                    title: values.title.trim(),
                    description: values.description.trim(),
                });

                resetForm();
                onClose();
                onCreated();
            } catch {
                setStatus("Could not create idea. Please try again.");
            }
        },
    });

    const handleClose = () => {
        if (formik.isSubmitting) return;

        formik.resetForm();
        onClose();
    };

    return (
        <Dialog
            open={open}
            onClose={handleClose}
            aria-describedby="create-idea-dialog-description"
            aria-labelledby="create-idea-dialog-title"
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
                id="create-idea-dialog-title"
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
                        <LightbulbOutlinedIcon/>
                    </Box>

                    <Box sx={{flex: 1, minWidth: 0}}>
                        <Typography variant="h6" component="span">
                            Create New Idea
                        </Typography>

                        <Typography id="create-idea-dialog-description" variant="body2" color="text.secondary">
                            Share your idea with the team
                        </Typography>
                    </Box>

                    <IconButton
                        aria-label="Close create idea dialog"
                        onClick={handleClose}
                        disabled={formik.isSubmitting}
                        size="small"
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
                <form id="idea-form" onSubmit={formik.handleSubmit} noValidate>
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
                            error={
                                formik.touched.title &&
                                Boolean(formik.errors.title)
                            }
                            helperText={
                                formik.touched.title
                                    ? formik.errors.title
                                    : ""
                            }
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
                            placeholder="Describe your idea and its benefits..."
                            fullWidth
                            size="small"
                            variant="outlined"
                            value={formik.values.description}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                            error={
                                formik.touched.description &&
                                Boolean(formik.errors.description)
                            }
                            helperText={
                                formik.touched.description
                                    ? formik.errors.description
                                    : ""
                            }
                            sx={{
                                "& .MuiOutlinedInput-root": {
                                    borderRadius: 2,
                                },
                            }}
                        />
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
                                New ideas start with Open status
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
                        color="inherit"
                        variant="outlined"
                        disabled={formik.isSubmitting}
                        sx={{
                            borderRadius: 2,
                            px: 3,
                            textTransform: "none",
                            boxShadow: "none",
                            width: {xs: "100%", sm: "auto"},
                        }}>Cancel</Button>
                <Button
                    form="idea-form"
                    type="submit"
                    variant="contained"
                    color="success"
                    disabled={formik.isSubmitting}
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
                    {formik.isSubmitting ? "Creating..." : "Create Idea"}
                </Button>
            </DialogActions>
        </Dialog>
    )
}

export default IdeaFormDialog;