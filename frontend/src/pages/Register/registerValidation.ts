import * as Yup from "yup";

export const registerValidationSchema = Yup.object({
    username: Yup.string()
        .trim()
        .required("Username is required."),

    email: Yup.string()
        .trim()
        .email("Enter a valid email address.")
        .required("Email is required."),

    company: Yup.string()
        .trim()
        .required("Company is required."),

    password: Yup.string()
        .required("Password is required."),

    confirmPassword: Yup.string()
        .required("Please confirm your password.")
        .oneOf(
            [Yup.ref("password")],
            "Passwords do not match."
        ),
});