import { z } from "zod";

export const createRequestSchema = z.object({
  title: z
    .string()
    .min(1, "Title wajib diisi")
    .max(255, "Title terlalu panjang"),

  description: z.string().optional(),

  approvalType: z.string().min(1, "Approval type wajib dipilih"),

  amount: z
    .union([
      z.number().positive("Amount harus lebih dari 0"),
      z.string().regex(/^\d+$/, "Amount harus angka"),
    ])
    .optional(),

  files: z.array(z.instanceof(File)).max(10, "Maksimal 10 file"),
});
export type CreateRequestSchema = z.infer<typeof createRequestSchema>;
