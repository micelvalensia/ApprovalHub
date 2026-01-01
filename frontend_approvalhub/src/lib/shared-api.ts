import api from "./axios";

export async function getApprovalFlowWithStepsOnly() {
  try {
    const response = await api.get("/approval-flows/with-steps");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
