import { prismaClient } from "../../config/database.js";
import ApiError from "../../middlewares/ApiError.js";

export const getAllApprovalFlowsService = async () => {
  const flows = await prismaClient.approvalFlows.findMany({
    include: {
      _count: {
        select: {
          steps: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return flows;
};

export const getApprovalFlowsWithStepsService = async () => {
  const flows = await prismaClient.approvalFlows.findMany({
    where: {
      steps: {
        some: {},
      },
    },
    include: {
      _count: {
        select: {
          steps: true,
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return flows;
};

export const getApprovalFlowByIdService = async (id) => {
  const flow = await prismaClient.approvalFlows.findUnique({
    where: { id: parseInt(id) },
    include: {
      steps: {
        orderBy: {
          stepOrder: "asc",
        },
        include: {
          approver: {
            select: {
              id: true,
              username: true,
              email: true,
            },
          },
        },
      },
    },
  });

  if (!flow) {
    throw new ApiError(404, "Approval flow not found");
  }

  return flow;
};

export const getApprovalFlowStepsByFlowIdService = async (flowId) => {
  // Check if flow exists
  const flow = await prismaClient.approvalFlows.findUnique({
    where: { id: parseInt(flowId) },
  });

  if (!flow) {
    throw new ApiError(404, "Approval flow not found");
  }

  const steps = await prismaClient.approvalFlowStep.findMany({
    where: { flowId: parseInt(flowId) },
    orderBy: {
      stepOrder: "asc",
    },
    include: {
      approver: {
        select: {
          id: true,
          username: true,
          email: true,
        },
      },
    },
  });

  return steps;
};

export const updateApprovalFlowStatusService = async (id, isActive) => {
  const flow = await prismaClient.approvalFlows.findUnique({
    where: { id: parseInt(id) },
  });

  if (!flow) {
    throw new ApiError(404, "Approval flow not found");
  }

  const updatedFlow = await prismaClient.approvalFlows.update({
    where: { id: parseInt(id) },
    data: { isActive },
  });

  return updatedFlow;
};

export const createApprovalFlowService = async ({
  name,
  status,
  description,
}) => {
  const isExistingFlow = await prismaClient.approvalFlows.findFirst({
    where: { name },
  });

  if (isExistingFlow) {
    throw new ApiError(400, "Flow name already exist's");
  }

  const newFlow = await prismaClient.approvalFlows.create({
    data: {
      name,
      description,
      isActive: status === "active",
    },
  });

  return newFlow;
};

export const saveApprovalFlowStepsService = async (flowId, steps) => {
  const flow = await prismaClient.approvalFlows.findUnique({
    where: { id: parseInt(flowId) },
  });

  if (!flow) {
    throw new ApiError(404, "Approval flow not found");
  }

  // Delete existing steps
  await prismaClient.approvalFlowStep.deleteMany({
    where: { flowId: parseInt(flowId) },
  });

  // Create new steps
  const createdSteps = await prismaClient.approvalFlowStep.createMany({
    data: steps.map((step) => ({
      flowId: parseInt(flowId),
      stepOrder: step.stepOrder,
      stepName: step.stepName,
      approverType: step.approverType,
      approverId: step.approverId ? parseInt(step.approverId) : null,
    })),
  });

  return createdSteps;
};

export const deleteApprovalFlowService = async (id) => {
  const flow = await prismaClient.approvalFlows.findUnique({
    where: { id: parseInt(id) },
  });

  if (!flow) {
    throw new ApiError(404, "Approval flow not found");
  }

  // Delete steps first (cascade)
  await prismaClient.approvalFlowStep.deleteMany({
    where: { flowId: parseInt(id) },
  });

  // Delete the flow
  await prismaClient.approvalFlows.delete({
    where: { id: parseInt(id) },
  });

  return { message: "Approval flow deleted successfully" };
};
