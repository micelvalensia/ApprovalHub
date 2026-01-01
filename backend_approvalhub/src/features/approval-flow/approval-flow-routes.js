import express from "express";
import { authenticate } from "../../middlewares/token.js";
import { adminOnly } from "../../middlewares/role-auth.js";
import {
  createApprovalFlowController,
  deleteApprovalFlowController,
  getAllApprovalFlowsController,
  getApprovalFlowByIdController,
  getApprovalFlowStepsByFlowIdController,
  getApprovalFlowsWithStepsController,
  saveApprovalFlowStepsController,
  updateApprovalFlowStatusController,
} from "./approval-flow-controller.js";
import { validate } from "../../middlewares/validate.js";
import {
  createApprovalFlow,
  saveApprovalFlowSteps,
} from "./approval-flow-validation.js";

const router = express.Router();

// Admin only - Get all approval flows
router.get("/", authenticate, getAllApprovalFlowsController);

// Get approval flows that have at least 1 step
router.get("/with-steps", authenticate, getApprovalFlowsWithStepsController);

// Admin only - Get approval flow by ID (includes steps)
router.get("/:id", authenticate, adminOnly(), getApprovalFlowByIdController);

// Admin only - Get steps by flow ID
router.get(
  "/:flowId/steps",
  authenticate,
  adminOnly(),
  getApprovalFlowStepsByFlowIdController,
);

router.post(
  "/",
  authenticate,
  adminOnly(),
  validate(createApprovalFlow),
  createApprovalFlowController,
);

// Admin only - Save steps for a flow
router.put(
  "/:flowId/steps",
  authenticate,
  adminOnly(),
  validate(saveApprovalFlowSteps),
  saveApprovalFlowStepsController,
);

// Admin only - Update approval flow status (active/inactive)
router.patch(
  "/:id/status",
  authenticate,
  adminOnly(),
  updateApprovalFlowStatusController,
);

// Admin only - Delete approval flow
router.delete("/:id", authenticate, adminOnly(), deleteApprovalFlowController);

export default router;
