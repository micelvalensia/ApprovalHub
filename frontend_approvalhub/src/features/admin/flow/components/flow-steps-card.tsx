"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";
import { LocalStep } from "../type";
import { StepRow } from "./step-row";

interface FlowStepsCardProps {
  steps: LocalStep[];
  stepErrors?: Record<string, string[]>;
  onAddStep: () => void;
  onUpdateStep: (stepId: string, updates: Partial<LocalStep>) => void;
  onDeleteStep: (stepId: string) => void;
}

export function FlowStepsCard({
  steps,
  stepErrors = {},
  onAddStep,
  onUpdateStep,
  onDeleteStep,
}: FlowStepsCardProps) {
  return (
    <Card>
      <CardContent>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900">Approval Steps</h3>
          <Button variant="outline" size="sm" onClick={onAddStep}>
            <Plus className="h-4 w-4 mr-1" />
            Add Step
          </Button>
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <StepRow
              key={step.id}
              step={step}
              errors={stepErrors[`step-${index}`]}
              onUpdate={(updates) => onUpdateStep(step.id, updates)}
              onDelete={() => onDeleteStep(step.id)}
            />
          ))}
          {steps.length === 0 && (
            <p className="text-sm text-gray-500 text-center py-4">
              No steps added yet. Click "Add Step" to create your first approval
              step.
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
