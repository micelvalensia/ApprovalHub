"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { GripVertical, Trash2 } from "lucide-react";
import { LocalStep } from "../type";
import { useQuery } from "@tanstack/react-query";
import { getAllUsers } from "@/features/admin/users/api/user";
import { User } from "@/features/admin/users/type";
import { cn } from "@/lib/utils";

interface StepRowProps {
  step: LocalStep;
  errors?: string[];
  onUpdate: (updates: Partial<LocalStep>) => void;
  onDelete: () => void;
}

export function StepRow({ step, errors, onUpdate, onDelete }: StepRowProps) {
  const { data: usersData } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const response = await getAllUsers();
      return response.data as User[];
    },
    enabled: step.approverType === "user",
  });

  const approvers = usersData?.filter((u) => u.role === "APPROVER") || [];
  const hasError = errors && errors.length > 0;

  const handleApproverTypeChange = (type: "user" | "department") => {
    onUpdate({ approverType: type, approver: "" });
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-2 p-3 rounded-lg",
        hasError ? "bg-red-50 border border-red-200" : "bg-gray-50",
      )}
    >
      <div className="flex items-center gap-3">
        <GripVertical className="h-5 w-5 text-gray-400 cursor-grab" />
        <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-white text-xs font-medium">
          {step.order}
        </span>

        <div className="flex-1 grid grid-cols-3 gap-3">
          <div className="space-y-1">
            <Label className="text-xs text-gray-500">Step Name</Label>
            <Input
              value={step.stepName}
              onChange={(e) => onUpdate({ stepName: e.target.value })}
              placeholder="Enter step name"
              className={cn(
                "h-9",
                hasError && !step.stepName && "border-red-500",
              )}
            />
          </div>

          <div className="space-y-1">
            <Label className="text-xs text-gray-500">Approver Type</Label>
            <Select
              value={step.approverType}
              onValueChange={(value) =>
                handleApproverTypeChange(value as "user" | "department")
              }
            >
              <SelectTrigger className="h-9 w-full">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="user">👤 Specific User</SelectItem>
                <SelectItem value="department">
                  🏢 Requester&apos;s Department
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1">
            <Label className="text-xs text-gray-500">Approver</Label>
            {step.approverType === "user" ? (
              <Select
                value={step.approver}
                onValueChange={(value) => onUpdate({ approver: value })}
              >
                <SelectTrigger
                  className={cn(
                    "h-9 w-full",
                    hasError && !step.approver && "border-red-500",
                  )}
                >
                  <SelectValue placeholder="Select approver" />
                </SelectTrigger>
                <SelectContent>
                  {approvers.map((user) => (
                    <SelectItem key={user.id} value={String(user.id)}>
                      {user.username}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="h-9 flex items-center px-3 text-sm text-gray-500 bg-gray-100 rounded-md border">
                Auto (based on requester)
              </div>
            )}
          </div>
        </div>

        <Button
          variant="ghost"
          size="icon-sm"
          onClick={onDelete}
          className="text-gray-400 hover:text-red-500"
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>

      {hasError && (
        <div className="ml-14 text-xs text-red-600">
          {errors.map((error, i) => (
            <p key={i}>{error}</p>
          ))}
        </div>
      )}
    </div>
  );
}
