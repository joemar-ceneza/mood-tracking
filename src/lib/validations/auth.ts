import { z } from "zod";

export const RegisterSchema = z.object({
  email: z.string().email("Invalid email format").trim().toLowerCase(),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export const UpdateNameSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type UpdateNameInput = z.infer<typeof UpdateNameSchema>;
