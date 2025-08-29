import z, { string } from "zod";
import { emailValidator, stringValidator } from "../../validators";

export const registerUserSchema = z.object({
  email: emailValidator("Email")
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters"),

  name: stringValidator("Name")
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces"),

  password: stringValidator("Password")
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be less than 50 characters")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[0-9]/, "Password must contain at least one number")
    .regex(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character"
    ),
});

const loginUserSchema = z.object({
  email: emailValidator("Email")
    .min(1, "Email is required")
    .max(255, "Email must be less than 255 characters"),

  password: stringValidator("Password").min(1, "Password is required"),
});
export const AuthValidatorSchemas = { registerUserSchema, loginUserSchema };
