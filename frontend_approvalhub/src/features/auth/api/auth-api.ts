import api from "@/lib/axios";
import { SignInData, SignInResponse } from "../type";

// Contoh API call yang memerlukan authentication
// Axios interceptor akan otomatis handle refresh token jika access token expired

export const getProfile = async () => {
  try {
    const response = await api.get("/user/profile");
    return response.data;
  } catch (error) {
    console.error("Get profile error:", error);
    throw error;
  }
};

export const updateProfile = async (data: any) => {
  try {
    const response = await api.put("/user/profile", data);
    return response.data;
  } catch (error) {
    console.error("Update profile error:", error);
    throw error;
  }
};

// Contoh lain - semua request akan otomatis include token
// dan auto refresh jika token expired
export const fetchProtectedData = async () => {
  try {
    const response = await api.get("/protected-endpoint");
    return response.data;
  } catch (error) {
    console.error("Fetch protected data error:", error);
    throw error;
  }
};

export const signInApi = async (data: SignInData): Promise<SignInResponse> => {
  try {
    const response = await api.post<SignInResponse>("/auth/login", data);

    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

export const logout = async (): Promise<void> => {
  try {
    await api.post("/auth/logout");
  } catch (error) {
    console.error("Logout error:", error);
  }
};

export const getMe = async () => {
  try {
    const response = await api.get("/auth/me");
    return response.data;
  } catch (error) {
    console.error("Get me error:", error);
    throw error;
  }
};
