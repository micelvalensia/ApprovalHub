import Joi from "joi";

export const createDepartmentValidation = Joi.object({
  name: Joi.string().min(3).required(),
  code: Joi.string().min(1).required(),
  description: Joi.string().optional().allow("", null),
});

export const updateDepartmentValidation = Joi.object({
  name: Joi.string().min(3).optional(),
  code: Joi.string().min(1).optional(),
  description: Joi.string().optional().allow("", null),
}).min(1);
