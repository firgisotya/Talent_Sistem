import ApiClient from './ApiClient';

export class PositionApi {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async getAllPositions() {
    const response = await this.apiClient.get('/positions');
    return response.data;
  }

  async createPosition(positionData: any) {
    const response = await this.apiClient.post('/positions', positionData);
    return response.data;
  }

  async updatePosition(id: string, positionData: any) {
    const response = await this.apiClient.put(`/positions/${id}`, positionData);
    return response.data;
  }

  async deletePosition(id: string) {
    const response = await this.apiClient.delete(`/positions/${id}`);
    return response.data;
  }
}