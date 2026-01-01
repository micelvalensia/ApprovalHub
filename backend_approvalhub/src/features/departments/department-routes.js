import express from "express";
import { authenticate } from "../../middlewares/token.js";
import { adminOnly, adminOrApprover } from "../../middlewares/role-auth.js";
import {
  getAllDepartmentsWithUserCountController,
  createDepartmentController,
  updateDepartmentController,
  deleteDepartmentController,
} from "./department-controller.js";
import { validate } from "../../middlewares/validate.js";
import {
  createDepartmentValidation,
  updateDepartmentValidation,
} from "./department-validation.js";

const router = express.Router();

// Admin or Approver - View all departments
router.get(
  "/",
  authenticate,
  adminOrApprover(),
  getAllDepartmentsWithUserCountController,
);

// Admin only - Create department
router.post(
  "/",
  authenticate,
  adminOnly(),
  validate(createDepartmentValidation),
  createDepartmentController,
);

// Admin only - Update department
router.put(
  "/:id",
  authenticate,
  adminOnly(),
  validate(updateDepartmentValidation),
  updateDepartmentController,
);

// Admin only - Delete department
router.delete("/:id", authenticate, adminOnly(), deleteDepartmentController);

export default router;
