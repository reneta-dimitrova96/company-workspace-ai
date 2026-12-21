import * as Yup from "yup";

export const ticketValidationSchema = Yup.object({
    title: Yup.string()
        .trim()
        .max(100, "Title must be 100 characters or fewer.")
        .required("Title is required."),

    description: Yup.string()
        .trim()
        .required("Description is required."),

    priority: Yup.string()
        .oneOf(["LOW", "MEDIUM", "HIGH"], "Invalid priority.")
        .required("Priority is required."),
});