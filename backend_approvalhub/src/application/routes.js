import express from "express";
import authRoutes from "../features/auth/auth-routes.js";
import userRoutes from "../features/user/user-routes.js";
import departmentRoutes from "../features/departments/department-routes.js";
import requestRoutes from "../features/request/request-routes.js";
import approvalFlowRoutes from "../features/approval-flow/approval-flow-routes.js";

const router = express.Router();

// Auth routes
router.use("/auth", authRoutes);

// User routes (protected)
router.use("/users", userRoutes);

// Department Routes
router.use("/departments", departmentRoutes);

// Approval Flow Routes
router.use("/approval-flows", approvalFlowRoutes);

// Request Routes
router.use("/requests", requestRoutes);

export default router;
