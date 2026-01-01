"use client";

import { useForm } from "react-hook-form";
import { createRequestSchema, CreateRequestSchema } from "../../validator";
import { zodResolver } from "@hookform/resolvers/zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, Send, Upload } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useCreateRequest } from "../../mutation";
import { Flow } from "@/features/admin/flow/type";
import { useQuery } from "@tanstack/react-query";
import { getApprovalFlows } from "@/features/admin/flow/api/approval-flow";
import { getApprovalFlowWithStepsOnly } from "@/lib/shared-api";

interface AddFormProps {
  selectedFiles: File[];
  onFilesChange: (files: File[]) => void;
  onSuccess?: () => void;
}

export function AddForm({
  selectedFiles,
  onFilesChange,
  onSuccess,
}: AddFormProps) {
  const [isDragging, setIsDragging] = useState(false);

  const { data: apiFlows, isLoading } = useQuery<Flow[]>({
    queryKey: ["approval-flows-with-steps"],
    queryFn: async () => {
      const response = await getApprovalFlowWithStepsOnly();
      return response.data;
    },
    refetchOnMount: "always",
    staleTime: Infinity,
  });

  const form = useForm<CreateRequestSchema>({
    resolver: zodResolver(createRequestSchema),
    defaultValues: {
      title: "",
      description: "",
      approvalType: "",
      amount: "",
      files: [],
    },
  });

  const createRequest = useCreateRequest();

  useEffect(() => {
    form.setValue("files", selectedFiles);
  }, [selectedFiles, form]);

  const handleSubmit = (status: "DRAFT" | "PENDING") => {
    form.handleSubmit((data) => {
      createRequest.mutate(
        { data, status },
        {
          onSuccess: () => {
            form.reset();
            onFilesChange([]);
            onSuccess?.();
          },
        },
      );
    })();
  };

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, onChange: (files: File[]) => void) => {
      e.preventDefault();
      setIsDragging(false);
      const files = Array.from(e.dataTransfer.files);
      const newFiles = [...selectedFiles, ...files];
      onFilesChange(newFiles);
      onChange(newFiles);
    },
    [selectedFiles, onFilesChange],
  );

  const handleFileSelect = useCallback(
    (
      e: React.ChangeEvent<HTMLInputElement>,
      onChange: (files: File[]) => void,
    ) => {
      if (e.target.files) {
        const files = Array.from(e.target.files);
        const newFiles = [...selectedFiles, ...files];
        onFilesChange(newFiles);
        onChange(newFiles);
      }
    },
    [selectedFiles, onFilesChange],
  );

  return (
    <Card className="border border-slate-300 rounded-lg bg-white p-6 gap-0">
      <CardHeader className="px-0 ">
        <CardTitle className="text-xl">Request Informations</CardTitle>
      </CardHeader>
      <CardContent className="px-0 mt-5">
        <Form {...form}>
          <form className="flex flex-col gap-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Title Request<span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="Insert Title Request"
                      {...field}
                      className="mt-1"
                    />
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
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Description
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Insert Description"
                      {...field}
                      className="mt-1 min-h-[100px]"
                      rows={4}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="approvalType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Approval Type<span className="text-red-500">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="mt-1 w-full">
                        <SelectValue placeholder="Select approval type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {apiFlows
                        ? apiFlows.map((d) => (
                            <SelectItem key={d.id} value={String(d.id)}>
                              {d.name}
                            </SelectItem>
                          ))
                        : null}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Amount<span className="text-red-500">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input placeholder="10000" {...field} className="mt-1" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="files"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-gray-700">
                    Lampiran File
                  </FormLabel>
                  <FormControl>
                    <div
                      className={`relative border-2 border-dashed rounded-lg p-8 transition-colors cursor-pointer ${
                        isDragging
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300 hover:border-gray-400"
                      }`}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={(e) => handleDrop(e, field.onChange)}
                      onClick={() =>
                        document.getElementById("file-input")?.click()
                      }
                    >
                      <input
                        id="file-input"
                        type="file"
                        multiple
                        className="hidden"
                        onChange={(e) => handleFileSelect(e, field.onChange)}
                      />
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <Upload className="w-8 h-8 mb-2 text-gray-400" />
                        <p className="text-sm">
                          Drag & drop atau klik untuk upload
                        </p>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-2 gap-3 w-full">
              <Button
                type="button"
                className="w-full"
                variant={"outline"}
                onClick={() => handleSubmit("DRAFT")}
                disabled={createRequest.isPending}
              >
                <Save />
                Save as Draft
              </Button>
              <Button
                type="button"
                className="w-full"
                onClick={() => handleSubmit("PENDING")}
                disabled={createRequest.isPending}
              >
                <Send />
                Submit
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
