import * as yup from "yup";
import { emailValidator, passwordValidator, stringValidator } from ".";

export const loginSchema = yup.object({
  email: emailValidator("Email")
    .email("Please enter a valid email")
    .required("Email is required")
    .max(255, "Email must be less than 255 characters"),
  password: stringValidator("Password")
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
export const registerSchema = yup.object({
  name: stringValidator("Name")
    .required("Name is required")
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters"),
  email: emailValidator("Email")
    .email("Please enter a valid email")
    .required("Email is required")
    .max(255, "Email must be less than 255 characters"),
  password: stringValidator("Password")
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});
export const resetPasswordSchema = yup.object({
  newPassword: passwordValidator("New Password"),
});
export const forgotPasswordSchema = yup.object({
  email: emailValidator("Email").max(
    255,
    "Email must be less than 255 characters"
  ),
});
