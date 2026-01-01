import api from "@/lib/axios";

export const getApprovalFlows = async () => {
  try {
    const response = await api.get("/approval-flows");
    return response.data;
  } catch (error) {
    console.error("Get approval flows error:", error);
    throw error;
  }
};

export const getApprovalFlowById = async (id: number) => {
  try {
    const response = await api.get(`/approval-flows/${id}`);
    return response.data;
  } catch (error) {
    console.error("Get approval flow by id error:", error);
    throw error;
  }
};

export const getApprovalFlowSteps = async (flowId: number) => {
  try {
    const response = await api.get(`/approval-flows/${flowId}/steps`);
    return response.data;
  } catch (error) {
    console.error("Get approval flow steps error:", error);
    throw error;
  }
};

export const updateApprovalFlowStatus = async (
  id: number,
  isActive: boolean,
) => {
  try {
    const response = await api.patch(`/approval-flows/${id}/status`, {
      isActive,
    });
    return response.data;
  } catch (error) {
    console.error("Update approval flow status error:", error);
    throw error;
  }
};

export const createApprovalFlows = async (
  name: string,
  description: string,
  status: string,
) => {
  try {
    const response = await api.post("/approval-flows", {
      name,
      description,
      status,
    });

    return response.data;
  } catch (error) {
    console.error("Create approval flow error:", error);
    throw error;
  }
};

export interface StepPayload {
  stepOrder: number;
  stepName: string;
  approverType: "USER" | "DEPARTMENT";
  approverId: number | null;
}

export const saveApprovalFlowSteps = async (
  flowId: number,
  steps: StepPayload[],
) => {
  try {
    const response = await api.put(`/approval-flows/${flowId}/steps`, {
      steps,
    });
    return response.data;
  } catch (error) {
    console.error("Save approval flow steps error:", error);
    throw error;
  }
};

export const deleteApprovalFlow = async (id: number) => {
  try {
    const response = await api.delete(`/approval-flows/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete approval flow error:", error);
    throw error;
  }
};
