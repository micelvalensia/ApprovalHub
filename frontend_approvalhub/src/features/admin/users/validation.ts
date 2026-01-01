import { z } from "zod";

export const userSchema = z.object({
  username: z
    .string()
    .min(3, "Username minimal 3 karakter")
    .max(50, "Username maksimal 50 karakter"),

  email: z.string().email("Format email tidak valid"),

  password: z
    .string()
    .min(8, "Password minimal 8 karakter")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
      "Password harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial",
    ),

  dept_id: z
    .number()
    .int("Department ID harus berupa bilangan bulat")
    .positive("Department ID harus positif"),

  role: z.enum(["ADMIN", "APPROVER", "REQUESTER"]),
});

export const editUserSchema = z.object({
  username: z
    .string()
    .min(3, "Username minimal 3 karakter")
    .max(50, "Username maksimal 50 karakter"),
  email: z.string().email("Format email tidak valid"),
  password: z
    .string()
    .optional()
    .refine(
      (val) =>
        !val ||
        (val.length >= 8 &&
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/.test(
            val,
          )),
      {
        message:
          "Password minimal 8 karakter dan harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial",
      },
    ),
  dept_id: z
    .number()
    .int("Department ID harus berupa bilangan bulat")
    .positive("Department ID harus positif"),
  role: z.enum(["ADMIN", "APPROVER", "REQUESTER"]),
});

export type UserFormData = z.infer<typeof userSchema>;
