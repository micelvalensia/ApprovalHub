"use client";

import { cn } from "@/lib/utils";

interface SidebarFlow {
  id: string;
  name: string;
  status?: "active" | "inactive";
  steps: { id: string }[];
  stepsCount?: number;
}

interface FlowSidebarProps {
  flows: SidebarFlow[];
  selectedFlowId: string | null;
  onSelectFlow: (flowId: string) => void;
}

export function FlowSidebar({
  flows,
  selectedFlowId,
  onSelectFlow,
}: FlowSidebarProps) {
  return (
    <div className="w-64 border rounded-lg bg-white">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-gray-900">Flows</h3>
      </div>
      <div className="p-2">
        {flows.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-4">No flows yet</p>
        ) : (
          flows.map((flow) => (
            <button
              key={flow.id}
              onClick={() => onSelectFlow(flow.id)}
              className={cn(
                "w-full text-left p-3 rounded-lg flex items-center justify-between transition-colors",
                selectedFlowId === flow.id
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-gray-50",
              )}
            >
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">{flow.name}</p>
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full",
                      flow.status === "active" ? "bg-green-500" : "bg-gray-300",
                    )}
                    title={flow.status === "active" ? "Active" : "Inactive"}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  {flow.stepsCount ?? flow.steps.length} steps
                </p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
