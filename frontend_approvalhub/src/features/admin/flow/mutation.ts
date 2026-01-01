import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createApprovalFlows,
  deleteApprovalFlow,
  saveApprovalFlowSteps,
  StepPayload,
  updateApprovalFlowStatus,
} from "./api/approval-flow";
import { toast } from "@/components/toast";

export const useCreateApprovalFlowMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      createApprovalFlows(data.name, data.description || "", "active"),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approval-flows"] });
      toast.success("Success", "Approval flow created successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to create approval flow",
      );
    },
  });
};

export const useUpdateApprovalFlowStatusMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      updateApprovalFlowStatus(id, isActive),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approval-flows"] });
      toast.success("Success", "Status updated successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to update status",
      );
    },
  });
};

export const useSaveApprovalFlowStepsMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ flowId, steps }: { flowId: number; steps: StepPayload[] }) =>
      saveApprovalFlowSteps(flowId, steps),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approval-flows"] });
      toast.success("Success", "Steps saved successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to save steps",
      );
    },
  });
};

export const useDeleteApprovalFlowMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => deleteApprovalFlow(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["approval-flows"] });
      toast.success("Success", "Approval flow deleted successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to delete approval flow",
      );
    },
  });
};
