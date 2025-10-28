import ApiClient from './ApiClient';

export class AdminApi {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async getAllBiodata() {
    const response = await this.apiClient.get('/admin/biodata');
    return response.data;
  }

  async getBiodataById(id: string) {
    const response = await this.apiClient.get(`/admin/biodata/${id}`);
    return response.data;
  }

  async deleteBiodataById(id: string) {
    const response = await this.apiClient.delete(`/admin/biodata/${id}`);
    return response.data;
  }

  async getStatistics() {
    const response = await this.apiClient.get('/admin/statistics');
    return response.data;
  }
}