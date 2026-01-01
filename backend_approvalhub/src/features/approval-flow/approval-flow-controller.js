import {
  createApprovalFlowService,
  deleteApprovalFlowService,
  getAllApprovalFlowsService,
  getApprovalFlowByIdService,
  getApprovalFlowStepsByFlowIdService,
  getApprovalFlowsWithStepsService,
  saveApprovalFlowStepsService,
  updateApprovalFlowStatusService,
} from "./approval-flow-service.js";

export const getAllApprovalFlowsController = async (req, res, next) => {
  try {
    const data = await getAllApprovalFlowsService();

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const getApprovalFlowsWithStepsController = async (req, res, next) => {
  try {
    const data = await getApprovalFlowsWithStepsService();

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const getApprovalFlowByIdController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await getApprovalFlowByIdService(id);

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const getApprovalFlowStepsByFlowIdController = async (
  req,
  res,
  next,
) => {
  try {
    const { flowId } = req.params;
    const data = await getApprovalFlowStepsByFlowIdService(flowId);

    res.status(200).json({ data });
  } catch (error) {
    next(error);
  }
};

export const updateApprovalFlowStatusController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    const data = await updateApprovalFlowStatusService(id, isActive);

    res.status(200).json({ message: "Status updated successfully", data });
  } catch (error) {
    next(error);
  }
};

export const createApprovalFlowController = async (req, res, next) => {
  try {
    const data = await createApprovalFlowService(req.body);

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const saveApprovalFlowStepsController = async (req, res, next) => {
  try {
    const { flowId } = req.params;
    const { steps } = req.body;

    const data = await saveApprovalFlowStepsService(flowId, steps);

    res.status(200).json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

export const deleteApprovalFlowController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await deleteApprovalFlowService(id);

    res.status(200).json({ success: true, ...data });
  } catch (error) {
    next(error);
  }
};
