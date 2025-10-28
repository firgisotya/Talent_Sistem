
import type { IPositionRepository } from '@/core/repositories';
import { PositionApi } from '../datasources/api/PositionApi';

export class PositionRepository implements IPositionRepository {
  private positionApi: PositionApi;

  constructor(positionApi: PositionApi) {
    this.positionApi = positionApi;
  }

  async getAllPositions(): Promise<any> {
    return await this.positionApi.getAllPositions();
  }

  async getAll(): Promise<any> {
    // Alias for getAllPositions for compatibility
    return await this.getAllPositions();
  }

  async createPosition(positionData: any): Promise<any> {
    return await this.positionApi.createPosition(positionData);
  }

  async updatePosition(id: string, positionData: any): Promise<any> {
    return await this.positionApi.updatePosition(id, positionData);
  }

  async deletePosition(id: string): Promise<void> {
    return await this.positionApi.deletePosition(id);
  }
}