import api from "@/lib/axios";
import { CreateRequestSchema } from "../../validator";

export async function createRequest(
  values: CreateRequestSchema,
  status: "DRAFT" | "PENDING" = "PENDING",
) {
  try {
    const formData = new FormData();

    formData.append("title", values.title);
    formData.append("description", values.description ?? "");
    formData.append("approvalType", values.approvalType);
    formData.append("status", status);

    if (values.amount) {
      formData.append("amount", String(values.amount));
    }

    values.files.forEach((file: File) => {
      formData.append("files", file);
    });

    const response = await api.post("/requests", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
