import {useFormik} from "formik";
import {registerValidationSchema} from "./registerValidation";
import {useNavigate} from "react-router-dom";
import {register} from "../../services/authService";
import axios from "axios";
import {Alert, Button, TextField} from "@mui/material";
import './RegisterPage.scss';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import CorporateFareIcon from '@mui/icons-material/CorporateFare';
import LockIcon from '@mui/icons-material/Lock';
import KeyIcon from '@mui/icons-material/Key';

const getFirstErrorMessage = (value: unknown): string | null => {
    if (Array.isArray(value) && typeof value[0] === "string") {
        return value[0];
    }

    if (typeof value === "string") {
        return value;
    }

    return null;
};

const RegisterPage = () => {
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            username: "",
            email: "",
            company: "",
            password: "",
            confirmPassword: "",
        },

        validationSchema: registerValidationSchema,

        onSubmit: async (values, {setStatus, setFieldError}) => {
            setStatus(undefined);

            try {
                await register({
                    username: values.username.trim(),
                    email: values.email.trim(),
                    company_name: values.company.trim(),
                    password: values.password,
                });

                navigate("/login", {
                    replace: true,
                    state: {
                        successMessage:
                            "Registration successful. You can now sign in.",
                    },
                });
            } catch (error) {
                if (
                    axios.isAxiosError(error) &&
                    error.response?.status === 400
                ) {
                    const data = error.response.data;

                    if (!data || typeof data !== "object") {
                        setStatus("Please check the registration details.");
                        return;
                    }

                    let hasFieldError = false;

                    const setServerFieldError = (
                        backendField: string,
                        formikField: string
                    ) => {
                        const message = getFirstErrorMessage(
                            (data as Record<string, unknown>)[backendField]
                        );

                        if (message) {
                            setFieldError(formikField, message);
                            hasFieldError = true;
                        }
                    };

                    setServerFieldError("username", "username");
                    setServerFieldError("email", "email");
                    setServerFieldError("company_name", "company");
                    setServerFieldError("password", "password");

                    const nonFieldError = getFirstErrorMessage(
                        (data as Record<string, unknown>).non_field_errors
                    );

                    if (nonFieldError) {
                        setStatus(nonFieldError);
                        hasFieldError = true;
                    }

                    if (!hasFieldError) {
                        setStatus(
                            "Please check the registration details."
                        );
                    }
                } else {
                    setStatus(
                        "Something went wrong. Please try again."
                    );
                }
            }
        },
    });

    return (
        <div className="register-page__div">
            <div>
                <h2 className="register-page__h2">Sign up</h2>
            </div>
            <div>
                <form onSubmit={formik.handleSubmit} noValidate>
                    <div className="register-page__div">
                        <div className="register-page__form">
                            <PersonIcon sx={{marginRight: "0.5rem"}}/>
                            <TextField required id="username"
                                       label="Your Username"
                                       variant="standard"
                                       name="username"
                                       autoComplete="username"
                                       disabled={formik.isSubmitting}
                                       value={formik.values.username}
                                       onChange={formik.handleChange}
                                       onBlur={formik.handleBlur}
                                       error={
                                           formik.touched.username &&
                                           Boolean(formik.errors.username)
                                       }
                                       helperText={
                                           formik.touched.username
                                               ? formik.errors.username
                                               : ""
                                       }/>
                        </div>
                        <div className="register-page__form">
                            <EmailIcon sx={{marginRight: "0.5rem"}}/>
                            <TextField required id="email"
                                       label="Your Email"
                                       variant="standard"
                                       type="email"
                                       name="email"
                                       autoComplete="email"
                                       disabled={formik.isSubmitting}
                                       value={formik.values.email}
                                       onChange={formik.handleChange}
                                       onBlur={formik.handleBlur}
                                       error={
                                           formik.touched.email &&
                                           Boolean(formik.errors.email)
                                       }
                                       helperText={
                                           formik.touched.email
                                               ? formik.errors.email
                                               : ""
                                       }/>
                        </div>
                        <div className="register-page__form">
                            <CorporateFareIcon sx={{marginRight: "0.5rem"}}/>
                            <TextField required id="company"
                                       label="Your Company"
                                       variant="standard"
                                       name="company"
                                       autoComplete="organization"
                                       disabled={formik.isSubmitting}
                                       value={formik.values.company}
                                       onChange={formik.handleChange}
                                       onBlur={formik.handleBlur}
                                       error={
                                           formik.touched.company &&
                                           Boolean(formik.errors.company)
                                       }
                                       helperText={
                                           formik.touched.company
                                               ? formik.errors.company
                                               : ""
                                       }/>
                        </div>
                        <div className="register-page__form">
                            <LockIcon sx={{marginRight: "0.5rem"}}/>
                            <TextField
                                required
                                id="password"
                                label="Password"
                                type="password"
                                autoComplete="new-password"
                                variant="standard"
                                name="password"
                                disabled={formik.isSubmitting}
                                value={formik.values.password}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={
                                    formik.touched.password &&
                                    Boolean(formik.errors.password)
                                }
                                helperText={
                                    formik.touched.password
                                        ? formik.errors.password
                                        : ""
                                }
                            />
                        </div>
                        <div className="register-page__form">
                            <KeyIcon sx={{marginRight: "0.5rem"}}/>
                            <TextField
                                required
                                id="confirm-password"
                                label="Confirm Password"
                                type="password"
                                autoComplete="new-password"
                                variant="standard"
                                name="confirmPassword"
                                disabled={formik.isSubmitting}
                                value={formik.values.confirmPassword}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                                error={
                                    formik.touched.confirmPassword &&
                                    Boolean(formik.errors.confirmPassword)
                                }
                                helperText={
                                    formik.touched.confirmPassword
                                        ? formik.errors.confirmPassword
                                        : ""
                                }
                            />
                        </div>
                        {formik.status && (
                            <Alert
                                severity="error"
                                sx={{mt: 2}}
                            >
                                {formik.status}
                            </Alert>
                        )}
                        <div style={{margin: "0.5rem"}}>
                            <Button
                                type="submit"
                                variant="contained"
                                disabled={formik.isSubmitting}
                                sx={{borderRadius: "12px"}}
                            >
                                {formik.isSubmitting ? "Registering..." : "Register"}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default RegisterPage;