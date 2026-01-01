"use client";

import { HeaderPage } from "@/components/header-page";
import { Plus } from "lucide-react";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { FlowSidebar } from "./components/flow-sidebar";
import { FlowEditor } from "./components/flow-editor";
import { getApprovalFlows } from "./api/approval-flow";
import { Flow, LocalFlow } from "./type";

export function FlowContent() {
  const [newFlow, setNewFlow] = useState<LocalFlow | null>(null);
  const [selectedFlowId, setSelectedFlowId] = useState<number | string | null>(
    null,
  );

  const { data: apiFlows, isLoading } = useQuery<Flow[]>({
    queryKey: ["approval-flows"],
    queryFn: async () => {
      const response = await getApprovalFlows();
      return response.data;
    },
    refetchOnMount: "always",
    staleTime: Infinity,
  });

  const allFlows: LocalFlow[] = [
    ...(apiFlows || []).map((f) => ({
      id: String(f.id),
      name: f.name,
      description: f.description || "",
      status: f.isActive ? ("active" as const) : ("inactive" as const),
      steps: [],
      isNew: false,
      apiId: f.id,
      stepsCount: f._count?.steps || 0,
    })),
    ...(newFlow ? [newFlow] : []),
  ];

  const selectedFlow = allFlows.find((f) => f.id === String(selectedFlowId));

  const handleNewFlow = () => {
    const newFlowId = `new-${Date.now()}`;
    const flow: LocalFlow = {
      id: newFlowId,
      name: "New Approval Flow",
      description: "",
      status: "active",
      steps: [],
      isNew: true,
    };
    setNewFlow(flow);
    setSelectedFlowId(newFlowId);
  };

  const handleFlowCreated = (apiId: number) => {
    setNewFlow(null);
    setSelectedFlowId(String(apiId));
  };

  const handleFlowDeleted = () => {
    setSelectedFlowId(null);
  };

  const handleSelectFlow = (flowId: string) => {
    setSelectedFlowId(flowId);
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-6">
      <HeaderPage
        subtitle="Create and manage multi-step approval workflows"
        title="Approval Flow Builder"
        button="New Flow"
        IconButton={Plus}
        handleClick={handleNewFlow}
      />

      <div className="flex gap-6">
        <FlowSidebar
          flows={allFlows}
          selectedFlowId={selectedFlowId ? String(selectedFlowId) : null}
          onSelectFlow={handleSelectFlow}
        />

        {selectedFlow ? (
          <FlowEditor
            key={selectedFlow.id}
            flow={selectedFlow}
            onFlowCreated={handleFlowCreated}
            onFlowDeleted={handleFlowDeleted}
          />
        ) : allFlows.length === 0 ? (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            No approval flows yet. Click &quot;New Flow&quot; to create one.
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            Select a flow or create a new one
          </div>
        )}
      </div>
    </div>
  );
}
