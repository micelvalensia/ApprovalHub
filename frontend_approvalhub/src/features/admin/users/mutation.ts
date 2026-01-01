import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createUser, updateUser, deleteUser } from "./api/user";
import { toast } from "@/components/toast";

export const useCreateUsers = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Success", "User created successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to create user",
      );
    },
  });
};

export const useUpdateUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: number;
      data: Partial<{
        username: string;
        email: string;
        password: string;
        dept_id: number;
        role: string;
      }>;
    }) => updateUser(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Success", "User updated successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to update user",
      );
    },
  });
};

export const useDeleteUserMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteUser,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      toast.success("Success", "User deleted successfully");
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to delete user",
      );
    },
  });
};
