import Joi from "joi";

export const createRequestValidation = Joi.object({
  title: Joi.string().min(3).max(255).required(),
  description: Joi.string().allow("", null).optional(),
  approvalType: Joi.string().required(),
  amount: Joi.number().positive().allow(null).optional(),
  status: Joi.string().valid("DRAFT", "PENDING").default("PENDING"),
});
