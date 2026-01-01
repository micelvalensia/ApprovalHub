"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { LocalFlow } from "../type";
import { ApprovalFlowFormData, approvalFlowSchema } from "../validation";
import { useEffect } from "react";

interface FlowDetailsCardProps {
  flow: LocalFlow;
  isStatusPending: boolean;
  isPending?: boolean;
  onStatusToggle: (checked: boolean) => void;
  onSave: (data: ApprovalFlowFormData) => void;
}

export function FlowDetailsCard({
  flow,
  isStatusPending,
  isPending,
  onStatusToggle,
  onSave,
}: FlowDetailsCardProps) {
  const form = useForm<ApprovalFlowFormData>({
    resolver: zodResolver(approvalFlowSchema),
    defaultValues: {
      name: flow.name,
      description: flow.description || "",
    },
  });

  useEffect(() => {
    form.reset({
      name: flow.name,
      description: flow.description || "",
    });
  }, [flow.id, form]);

  const handleSubmit = (data: ApprovalFlowFormData) => {
    onSave(data);
  };

  return (
    <Card>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)}>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        Flow Name <span className="text-red-500">*</span>
                      </FormLabel>
                      <FormControl>
                        <Input placeholder="Enter flow name" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Description</FormLabel>
                      <FormControl>
                        <Input placeholder="Enter description" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="space-y-2">
                <FormLabel>Status</FormLabel>
                <div className="flex items-center gap-3">
                  <Switch
                    checked={flow.status === "active"}
                    onCheckedChange={onStatusToggle}
                    disabled={flow.isNew || isStatusPending}
                  />
                  <Badge
                    className={
                      flow.status === "active"
                        ? "bg-green-100 text-green-700 hover:bg-green-100"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-100"
                    }
                  >
                    {flow.status === "active" ? "Active" : "Inactive"}
                  </Badge>
                </div>
                {flow.isNew && (
                  <p className="text-xs text-gray-500">
                    Save flow first to change status
                  </p>
                )}
              </div>
            </div>
            {flow.isNew && (
              <div className="flex justify-end mt-4">
                <Button type="submit" disabled={isPending}>
                  <Save className="h-4 w-4 mr-1" />
                  {isPending ? "Saving..." : "Save"}
                </Button>
              </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
