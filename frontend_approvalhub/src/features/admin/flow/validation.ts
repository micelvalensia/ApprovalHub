import z from "zod";

export const approvalFlowSchema = z.object({
  name: z.string().min(1, "Flow name is required"),
  description: z.string().optional(),
});

export type ApprovalFlowFormData = z.infer<typeof approvalFlowSchema>;

// Step validation schema with conditional validation
export const stepSchema = z
  .object({
    stepName: z.string(),
    approverType: z.enum(["user", "department"]),
    approver: z.string(),
  })
  .superRefine((data, ctx) => {
    // For USER type: stepName and approverId are required
    if (data.approverType === "user") {
      if (!data.stepName || data.stepName.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Step name is required for specific user",
          path: ["stepName"],
        });
      }
      if (!data.approver || data.approver.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Approver is required for specific user",
          path: ["approver"],
        });
      }
    }

    // For DEPARTMENT type: only stepName is required
    if (data.approverType === "department") {
      if (!data.stepName || data.stepName.trim() === "") {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Step name is required for department",
          path: ["stepName"],
        });
      }
    }
  });

export type StepFormData = z.infer<typeof stepSchema>;

// Validate all steps before saving
export const validateSteps = (
  steps: Array<{ stepName: string; approverType: string; approver: string }>,
): { isValid: boolean; errors: Record<string, string[]> } => {
  const errors: Record<string, string[]> = {};
  let isValid = true;

  steps.forEach((step, index) => {
    const result = stepSchema.safeParse({
      stepName: step.stepName,
      approverType: step.approverType as "user" | "department",
      approver: step.approver,
    });

    if (!result.success) {
      isValid = false;
      errors[`step-${index}`] = result.error.issues.map((e) => e.message);
    }
  });

  return { isValid, errors };
};
