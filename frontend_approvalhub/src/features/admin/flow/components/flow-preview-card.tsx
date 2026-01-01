"use client";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Users, Check, ChevronRight } from "lucide-react";
import { LocalStep } from "../type";

interface FlowPreviewCardProps {
  steps: LocalStep[];
}

export function FlowPreviewCard({ steps }: FlowPreviewCardProps) {
  return (
    <Card>
      <CardContent>
        <h3 className="font-semibold text-gray-900 mb-4">Flow Preview</h3>
        <div className="flex items-center gap-3 flex-wrap">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center gap-2">
              <div className="flex items-center gap-2 bg-gray-50 rounded-full px-3 py-1.5">
                <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-white text-xs">
                  {index + 1}
                </span>
                <Users className="h-4 w-4 text-gray-500" />
                <span className="text-sm">{step.stepName || "Untitled"}</span>
              </div>
              {index < steps.length - 1 ? <ChevronRight /> : null}
              {index === steps.length - 1 && (
                <Badge
                  variant="outline"
                  className="bg-green-50 text-green-600 border-green-200"
                >
                  <Check className="h-3 w-3 mr-1" />
                  Completed
                </Badge>
              )}
            </div>
          ))}
          {steps.length === 0 && (
            <p className="text-sm text-gray-500">No steps to preview</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
