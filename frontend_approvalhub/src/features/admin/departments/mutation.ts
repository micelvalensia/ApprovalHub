import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "./api/department";
import { toast } from "@/components/toast";

export const useCreateDepartmentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createDepartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      toast.success("Success", "Department created successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to create department",
      );
    },
  });
};

export const useUpdateDepartmentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<{ name: string; code: string; description?: string }>;
    }) => updateDepartment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      toast.success("Success", "Department updated successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to update department",
      );
    },
  });
};

export const useDeleteDepartmentMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteDepartment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departments"] });
      toast.success("Success", "Department deleted successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to delete department",
      );
    },
  });
};
