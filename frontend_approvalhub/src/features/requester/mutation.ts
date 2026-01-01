import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createRequest } from "./add-request/api/add-request";
import { toast } from "@/components/toast";
import { CreateRequestSchema } from "./validator";

interface CreateRequestParams {
  data: CreateRequestSchema;
  status: "DRAFT" | "PENDING";
}

export const useCreateRequest = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ data, status }: CreateRequestParams) =>
      createRequest(data, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["my-requests"] });
      const message =
        variables.status === "DRAFT"
          ? "Request saved as draft"
          : "Request submitted successfully";
      toast.success("Success", message);
    },
    onError: (error: any) => {
      toast.error(
        "Error",
        error.response?.data?.message || "Failed to create request",
      );
    },
  });
};
