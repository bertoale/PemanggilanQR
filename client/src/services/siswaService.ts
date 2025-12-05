import { apiClient, apiPublic } from "@/lib/api.config";

interface SiswaData {
  name: string;
  class_id: number;
}

export const siswaService = {
  async GetAll() {
    const response = await apiClient.get("/students");
    return response.data.data;
  },
  async GetById(id: number) {
    const response = await apiPublic.get(`/students/${id}`);
    return response.data.data;
  },
  async Create(data: SiswaData) {
    const response = await apiClient.post("/students", data);
    return response.data.data;
  },
  async Update(id: number, data: SiswaData) {
    const response = await apiClient.put(`/students/${id}`, data);
    return response.data.data;
  },
  async Delete(id: number) {
    const response = await apiClient.delete(`/students/${id}`);
    return response.data.data;
  },
  async GetQR(id: number) {
    const response = await apiClient.get(`/students/${id}/qr`, {
      responseType: "blob",
    });
    return response.data;
  },
};
