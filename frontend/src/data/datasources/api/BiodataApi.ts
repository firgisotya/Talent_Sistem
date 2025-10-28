import ApiClient from './ApiClient';

export class BiodataApi {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async createBiodata(biodataData: any) {
    const response = await this.apiClient.post('/biodata', biodataData);
    return response.data;
  }

  async getBiodata(userId: string) {
    const response = await this.apiClient.get(`/biodata/user/${userId}`);
    return response.data;
  }

  async getAllBiodata() {
    const response = await this.apiClient.get('/biodata');
    return response.data;
  }

  async getBiodataById(id: string) {
    const response = await this.apiClient.get(`/biodata/${id}`);
    return response.data;
  }

  async updateBiodata(id: string, biodataData: any) {
    const response = await this.apiClient.put(`/biodata/${id}`, biodataData);
    return response.data;
  }

  async deleteBiodata(id: string) {
    const response = await this.apiClient.delete(`/biodata/${id}`);
    return response.data;
  }
}