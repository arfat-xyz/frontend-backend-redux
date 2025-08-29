import z from "zod";

// String validator
export const stringValidator = (fieldName: string) =>
  z.string({
    invalid_type_error: `${fieldName} must be a string`,
    required_error: `${fieldName} is required`,
  });

// Number validator
export const numberValidator = (fieldName: string) =>
  z.number({
    invalid_type_error: `${fieldName} must be a number`,
    required_error: `${fieldName} is required`,
  });

// Boolean validator
export const booleanValidator = (fieldName: string) =>
  z.boolean({
    invalid_type_error: `${fieldName} must be a boolean`,
    required_error: `${fieldName} is required`,
  });

// Email validator
export const emailValidator = (fieldName: string) =>
  z
    .string({
      invalid_type_error: `${fieldName} must be a string`,
      required_error: `${fieldName} is required`,
    })
    .email(`${fieldName} must be a valid email`);

// Date validator
export const dateValidator = (fieldName: string) =>
  z.preprocess((arg) => {
    if (typeof arg === "string" || arg instanceof Date) return new Date(arg);
  }, z.date({ invalid_type_error: `${fieldName} must be a valid date` }));

// Array validator
export const arrayValidator = <T>(fieldName: string, schema: z.ZodType<T>) =>
  z.array(schema, {
    invalid_type_error: `${fieldName} must be an array`,
    required_error: `${fieldName} is required`,
  });
