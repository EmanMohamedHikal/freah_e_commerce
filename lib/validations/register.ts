import { z } from "zod";

const nameRegex = /^[A-Za-z\u0600-\u06FF\s]{2,30}$/;

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

const phoneRegex = /^(?:\+20|0020|0)?1[0125][0-9]{8}$/;
//  schema
export const registerSchema = z
  .object({
    name: z
      .string()
      .trim() 
      .min(2, "Name must be at least 2 characters")
      .max(30, "Name is too long")
      .regex(nameRegex, "Enter a valid name"),

    email: z
      .string()
      .trim()
      .toLowerCase() 
      .min(1, "Email is required")
      .email("Enter a valid email"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        passwordRegex,
        "Password must include uppercase, lowercase, number and special character",
      ),

    rePassword: z.string().min(1, "Please confirm your password"),

    phone: z
      .string()
      .trim()
      .min(11, "Phone must be 11 digits")
      .max(11, "Phone must be 11 digits")
      .regex(phoneRegex, "Enter a valid Egyptian phone number"),

    terms: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms",
    }),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
