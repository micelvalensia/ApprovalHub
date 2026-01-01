import express from "express";
import { authenticate } from "../../middlewares/token.js";
import {
  adminOnly,
  adminOrApprover,
  allRoles,
} from "../../middlewares/role-auth.js";
import {
  createUserController,
  deleteUserController,
  getAllUsersController,
  updateUserController,
} from "./user-controller.js";
import {
  createUserValidation,
  updateUserValidation,
} from "./user-validation.js";
import { validate } from "../../middlewares/validate.js";

const router = express.Router();

// Admin only - Get all users
router.get("/", authenticate, adminOrApprover(), getAllUsersController);

// Admin only - Create new user
router.post(
  "/",
  authenticate,
  adminOnly(),
  validate(createUserValidation),
  createUserController,
);

router.delete("/:id", authenticate, adminOnly(), deleteUserController);

// Admin only - Update user
router.put(
  "/:id",
  authenticate,
  adminOnly(),
  validate(updateUserValidation),
  updateUserController,
);

// All authenticated users - Get own profile
router.get("/profile", authenticate, allRoles(), (req, res) => {
  res.json({
    success: true,
    data: req.user,
  });
});

// Admin only routes
router.get("/admin-only", authenticate, adminOnly(), (req, res) => {
  res.json({
    success: true,
    message: "Ini hanya bisa diakses admin",
  });
});

// Admin or Approver routes
router.get("/admin-approver", authenticate, adminOrApprover(), (req, res) => {
  res.json({
    success: true,
    message: "Ini bisa diakses admin dan approver",
  });
});

export default router;
