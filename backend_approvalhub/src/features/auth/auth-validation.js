import Joi from "joi";

export const registerValidation = Joi.object({
  username: Joi.string().min(3).max(50).required().messages({
    "string.empty": "Username harus diisi",
    "string.min": "Username minimal 3 karakter",
    "string.max": "Username maksimal 50 karakter",
    "any.required": "Username harus diisi",
  }),

  email: Joi.string().email().required().messages({
    "string.empty": "Email harus diisi",
    "string.email": "Format email tidak valid",
    "any.required": "Email harus diisi",
  }),

  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      "string.empty": "Password harus diisi",
      "string.min": "Password minimal 8 karakter",
      "string.pattern.base":
        "Password harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial",
      "any.required": "Password harus diisi",
    }),

  dept_id: Joi.number().integer().positive().required().messages({
    "number.base": "Department ID harus berupa angka",
    "number.integer": "Department ID harus berupa bilangan bulat",
    "number.positive": "Department ID harus positif",
    "any.required": "Department ID harus diisi",
  }),

  role: Joi.string()
    .valid("ADMIN", "APPROVER", "REQUESTER")
    .default("REQUESTER")
    .messages({
      "any.only": "Role harus salah satu dari: ADMIN, APPROVER, REQUESTER",
    }),
});

export const loginValidation = Joi.object({
  email: Joi.string().email().required().messages({
    "string.empty": "Email harus diisi",
    "string.email": "Format email tidak valid",
    "any.required": "Email harus diisi",
  }),
  password: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/)
    .required()
    .messages({
      "string.empty": "Password harus diisi",
      "string.min": "Password minimal 8 karakter",
      "string.pattern.base":
        "Password harus mengandung huruf besar, huruf kecil, angka, dan karakter spesial",
      "any.required": "Password harus diisi",
    }),
});
