import api from "@/lib/axios";

export async function getAllMyRequests() {
  try {
    const response = await api.get("/requests");
    return response.data;
  } catch (error) {
    console.error("Error fetching my requests:", error);
    throw error;
  }
}
