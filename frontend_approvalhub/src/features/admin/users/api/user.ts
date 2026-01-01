import api from "@/lib/axios";

export const getAllUsers = async () => {
  try {
    const response = await api.get("/users");
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const createUser = async (data: {
  username: string;
  email: string;
  dept_id: number;
  role: string;
  password: string;
}) => {
  try {
    const response = await api.post("/users", data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const updateUser = async (
  id: number,
  data: Partial<{
    username: string;
    email: string;
    password: string;
    dept_id: number;
    role: string;
  }>,
) => {
  try {
    const response = await api.put(`/users/${id}`, data);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const deleteUser = async (id: number) => {
  try {
    const response = await api.delete(`/users/${id}`);
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
