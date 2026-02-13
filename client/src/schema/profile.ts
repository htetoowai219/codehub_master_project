import { z } from "zod";

export const updateNameSchema = z.object({
  name: z
    .string()
    .min(3, { message: "Username must be at least 3 characters long" }),
});

export const updateEmailSchema = z.object({
  email: z.email({ message: "Please enter a valid email address" }),
});

export const updatePasswordSchema = z
  .object({
    oldPassword: z.string().min(1, "Enter your current password"),
    newPassword: z
      .string()
      .min(8, { message: "Password must be at least 8 characters long" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
