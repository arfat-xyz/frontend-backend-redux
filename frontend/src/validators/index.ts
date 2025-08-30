import * as yup from "yup";

// ✅ String validator
export const stringValidator = (fieldName: string) =>
  yup
    .string()
    .typeError(`${fieldName} must be a string`)
    .required(`${fieldName} is required`);

// ✅ Number validator
export const numberValidator = (fieldName: string) =>
  yup
    .number()
    .typeError(`${fieldName} must be a number`)
    .required(`${fieldName} is required`);

// ✅ Boolean validator
export const booleanValidator = (fieldName: string) =>
  yup
    .boolean()
    .typeError(`${fieldName} must be a boolean`)
    .required(`${fieldName} is required`);

// ✅ Email validator
export const emailValidator = (fieldName: string) =>
  yup
    .string()
    .email(`${fieldName} must be a valid email`)
    .required(`${fieldName} is required`);

// ✅ Date validator
export const dateValidator = (fieldName: string) =>
  yup
    .date()
    .typeError(`${fieldName} must be a valid date`)
    .required(`${fieldName} is required`);

// ✅ Array validator
export const arrayValidator = <T>(fieldName: string, schema: yup.Schema<T>) =>
  yup
    .array()
    .of(schema)
    .typeError(`${fieldName} must be an array`)
    .required(`${fieldName} is required`);

// ✅ Password validator
export const passwordValidator = (fieldName: string) =>
  yup
    .string()
    .required(`${fieldName} is required`)
    .min(8, "Password must be at least 8 characters long")
    .max(50, "Password must be less than 50 characters")
    .matches(/[a-z]/, "Password must contain at least one lowercase letter")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number")
    .matches(
      /[^a-zA-Z0-9]/,
      "Password must contain at least one special character"
    );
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
