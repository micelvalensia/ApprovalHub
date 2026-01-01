import api from "@/lib/axios";

export const getDepartments = async () => {
  try {
    const response = await api.get("/departments");
    return response.data;
  } catch (error) {
    console.error("Get departments error:", error);
    throw error;
  }
};

export const createDepartment = async (data: {
  name: string;
  code: string;
  description?: string;
}) => {
  try {
    const response = await api.post("/departments", data);
    return response.data;
  } catch (error) {
    console.error("Create department error:", error);
    throw error;
  }
};

export const updateDepartment = async (
  id: string,
  data: Partial<{
    name: string;
    code: string;
    description?: string;
  }>,
) => {
  try {
    const response = await api.put(`/departments/${id}`, data);
    return response.data;
  } catch (error) {
    console.error("Update department error:", error);
    throw error;
  }
};

export const deleteDepartment = async (id: string) => {
  try {
    const response = await api.delete(`/departments/${id}`);
    return response.data;
  } catch (error) {
    console.error("Delete department error:", error);
    throw error;
  }
};
