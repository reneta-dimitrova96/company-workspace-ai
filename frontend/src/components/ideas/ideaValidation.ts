import * as Yup from "yup";

export const ideaValidationSchema = Yup.object({
    title: Yup.string()
        .trim()
        .required("Title is required."),

    description: Yup.string()
        .trim()
        .required("Description is required."),
});