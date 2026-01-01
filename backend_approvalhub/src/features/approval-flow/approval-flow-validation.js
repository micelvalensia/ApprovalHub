import Joi from "joi";

export const createApprovalFlow = Joi.object({
  name: Joi.string().min(3).required(),
  status: Joi.string().valid("active", "inactive").default("active").messages({
    "any.only": "Status harus salah satu dari: active, inactive",
  }),
  description: Joi.string().optional().allow("", null),
});

const stepSchema = Joi.object({
  stepOrder: Joi.number().integer().min(1).required(),
  stepName: Joi.string().min(1).required().messages({
    "string.empty": "Step name is required",
    "any.required": "Step name is required",
  }),
  approverType: Joi.string().valid("USER", "DEPARTMENT").required().messages({
    "any.only": "Approver type must be USER or DEPARTMENT",
    "any.required": "Approver type is required",
  }),
  approverId: Joi.when("approverType", {
    is: "USER",
    then: Joi.number().integer().required().messages({
      "any.required": "Approver is required when type is USER",
    }),
    otherwise: Joi.allow(null),
  }),
});

export const saveApprovalFlowSteps = Joi.object({
  steps: Joi.array().items(stepSchema).min(0).required(),
});
