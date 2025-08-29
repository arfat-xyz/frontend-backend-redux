import z from "zod";
import {
  emailValidator,
  passwordValidator,
  stringValidator,
} from "../../validators";

export const registerUserSchema = z.object({
  email: emailValidator("Email")
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters"),

  name: stringValidator("Name")
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  password: passwordValidator("Password"),
});

const loginUserSchema = z.object({
  email: emailValidator("Email")
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters"),

  password: stringValidator("Password").min(1, "Password is required"),
});
const forgetPasswordSchema = z.object({
  email: emailValidator("Email")
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters"),
});

const resetPasswordSchema = z.object({
  id: stringValidator("ID").min(1, "ID is required"), // Ensure the ID is not empty
  newPassword: passwordValidator("New Password"),
});

const changePasswordSchema = z.object({
  oldPassword: stringValidator("Old Password").min(
    1,
    "Old Password is required"
  ),

  newPassword: passwordValidator("New Password"),
});
export const AuthValidatorSchemas = {
  registerUserSchema,
  loginUserSchema,
  forgetPasswordSchema,
  resetPasswordSchema,
  changePasswordSchema,
};
