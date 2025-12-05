import { apiClient } from "@/lib/api.config";

interface KelasData {
  name: string;
}

export const kelasService = {
  async GetAll() {
    const response = await apiClient.get("/classes");
    return response.data.data;
  },

  async Create(data: KelasData) {
    const response = await apiClient.post("/classes", data);
    return response.data;
  },

  async Update(id: number, data: KelasData) {
    const response = await apiClient.put(`/classes/${id}`, data);
    return response.data;
  },

  async Delete(id: number) {
    const response = await apiClient.delete(`/classes/${id}`);
    return response.data;
  },
};
