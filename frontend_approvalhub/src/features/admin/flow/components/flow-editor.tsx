"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Save, Trash2 } from "lucide-react";
import { ApprovalStep, LocalFlow, LocalStep } from "../type";
import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FlowDetailsCard } from "./flow-details-card";
import { FlowStepsCard } from "./flow-steps-card";
import { FlowPreviewCard } from "./flow-preview-card";
import { ApprovalFlowFormData, validateSteps } from "../validation";
import { getApprovalFlowSteps } from "../api/approval-flow";
import {
  useCreateApprovalFlowMutation,
  useDeleteApprovalFlowMutation,
  useSaveApprovalFlowStepsMutation,
  useUpdateApprovalFlowStatusMutation,
} from "../mutation";
import { toast } from "@/components/toast";
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal";

interface FlowEditorProps {
  flow: LocalFlow;
  onFlowCreated?: (apiId: number) => void;
  onFlowDeleted?: () => void;
}

export function FlowEditor({
  flow,
  onFlowCreated,
  onFlowDeleted,
}: FlowEditorProps) {
  const [localFlow, setLocalFlow] = useState<LocalFlow>(flow);
  const [stepErrors, setStepErrors] = useState<Record<string, string[]>>({});
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const createMutation = useCreateApprovalFlowMutation();
  const statusMutation = useUpdateApprovalFlowStatusMutation();
  const saveStepsMutation = useSaveApprovalFlowStepsMutation();
  const deleteMutation = useDeleteApprovalFlowMutation();

  // Fetch steps when flow is selected (not new)
  const { data: stepsData, isLoading: isLoadingSteps } = useQuery<
    ApprovalStep[]
  >({
    queryKey: ["approval-flow-steps", flow.apiId],
    queryFn: async () => {
      const response = await getApprovalFlowSteps(flow.apiId!);
      return response.data;
    },
    enabled: !flow.isNew && !!flow.apiId,
    refetchOnMount: "always",
    staleTime: 0,
  });

  // Update local steps when data is fetched
  useEffect(() => {
    if (stepsData) {
      const mappedSteps: LocalStep[] = stepsData.map((s) => ({
        id: String(s.id),
        stepName: s.stepName,
        approverType: s.approverType.toLowerCase() as "user" | "department",
        approver: s.approverId ? String(s.approverId) : "",
        order: s.stepOrder,
      }));
      setLocalFlow((prev) => ({ ...prev, steps: mappedSteps }));
    }
  }, [stepsData]);

  const handleStatusToggle = (checked: boolean) => {
    const newStatus = checked ? "active" : "inactive";
    setLocalFlow({ ...localFlow, status: newStatus });

    if (localFlow.apiId) {
      statusMutation.mutate(
        { id: localFlow.apiId, isActive: checked },
        {
          onError: () => {
            setLocalFlow((prev) => ({
              ...prev,
              status: prev.status === "active" ? "inactive" : "active",
            }));
          },
        },
      );
    }
  };

  const handleAddStep = () => {
    const newStep: LocalStep = {
      id: `step-${Date.now()}`,
      stepName: "",
      approverType: "user",
      approver: "",
      order: localFlow.steps.length + 1,
    };
    setLocalFlow({ ...localFlow, steps: [...localFlow.steps, newStep] });
  };

  const handleUpdateStep = (stepId: string, updates: Partial<LocalStep>) => {
    setLocalFlow({
      ...localFlow,
      steps: localFlow.steps.map((step) =>
        step.id === stepId ? { ...step, ...updates } : step,
      ),
    });
  };

  const handleDeleteStep = (stepId: string) => {
    setLocalFlow({
      ...localFlow,
      steps: localFlow.steps
        .filter((step) => step.id !== stepId)
        .map((step, index) => ({ ...step, order: index + 1 })),
    });
  };

  const handleSave = (data: ApprovalFlowFormData) => {
    if (localFlow.isNew) {
      createMutation.mutate(data, {
        onSuccess: (response) => {
          onFlowCreated?.(response.data.id);
        },
      });
    }
  };

  const handleSaveSteps = () => {
    if (!localFlow.apiId) return;

    // Validate steps before saving
    const stepsToValidate = localFlow.steps.map((step) => ({
      stepName: step.stepName,
      approverType: step.approverType,
      approver: step.approver,
    }));

    const { isValid, errors } = validateSteps(stepsToValidate);

    if (!isValid) {
      setStepErrors(errors);
      toast.error("Validation Error", "Please fix the errors in the steps");
      return;
    }

    setStepErrors({});

    const stepsPayload = localFlow.steps.map((step) => ({
      stepOrder: step.order,
      stepName: step.stepName,
      approverType: step.approverType.toUpperCase() as "USER" | "DEPARTMENT",
      approverId: step.approver ? parseInt(step.approver) : null,
    }));

    saveStepsMutation.mutate({
      flowId: localFlow.apiId,
      steps: stepsPayload,
    });
  };

  const handleDeleteFlow = () => {
    if (!localFlow.apiId) return;

    deleteMutation.mutate(localFlow.apiId, {
      onSuccess: () => {
        setIsDeleteModalOpen(false);
        onFlowDeleted?.();
      },
    });
  };

  return (
    <div className="flex-1 space-y-6">
      <FlowDetailsCard
        flow={localFlow}
        isStatusPending={statusMutation.isPending}
        isPending={createMutation.isPending}
        onStatusToggle={handleStatusToggle}
        onSave={handleSave}
      />

      {!localFlow.isNew && (
        <>
          {isLoadingSteps ? (
            <Card>
              <CardContent>
                <p className="text-sm text-gray-500 text-center py-4">
                  Loading steps...
                </p>
              </CardContent>
            </Card>
          ) : (
            <>
              <FlowStepsCard
                steps={localFlow.steps}
                stepErrors={stepErrors}
                onAddStep={handleAddStep}
                onUpdateStep={handleUpdateStep}
                onDeleteStep={handleDeleteStep}
              />

              <FlowPreviewCard steps={localFlow.steps} />
            </>
          )}
        </>
      )}

      {localFlow.isNew && (
        <Card>
          <CardContent>
            <p className="text-sm text-gray-500 text-center py-4">
              Save the flow first to add approval steps.
            </p>
          </CardContent>
        </Card>
      )}

      {!localFlow.isNew && !isLoadingSteps && localFlow.steps.length > 0 && (
        <div className="flex justify-between">
          <Button
            variant="destructive"
            onClick={() => setIsDeleteModalOpen(true)}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete Flow
          </Button>
          <Button
            onClick={handleSaveSteps}
            disabled={saveStepsMutation.isPending}
          >
            <Save className="h-4 w-4 mr-1" />
            {saveStepsMutation.isPending ? "Saving..." : "Save Steps"}
          </Button>
        </div>
      )}

      {!localFlow.isNew && !isLoadingSteps && localFlow.steps.length === 0 && (
        <div className="flex justify-start">
          <Button
            variant="destructive"
            onClick={() => setIsDeleteModalOpen(true)}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4 mr-1" />
            Delete Flow
          </Button>
        </div>
      )}

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteFlow}
        title="Delete Approval Flow"
        itemName={localFlow.name}
        itemType="approval flow"
        isLoading={deleteMutation.isPending}
      />
    </div>
  );
}
