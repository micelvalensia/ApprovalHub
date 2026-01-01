import { z } from "zod";

export const signInSchema = z.object({
  email: z.email({
    message: "Email tidak valid",
  }),
  password: z.string().min(1, "Password Harus Diisi"),
});

export type SignInSchema = z.infer<typeof signInSchema>;
