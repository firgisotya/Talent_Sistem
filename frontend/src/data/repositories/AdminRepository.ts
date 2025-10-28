
import type { IAdminRepository } from '@/core/repositories';
import { AdminApi } from '../datasources/api/AdminApi';

export class AdminRepository implements IAdminRepository {
  private adminApi: AdminApi;

  constructor(adminApi: AdminApi) {
    this.adminApi = adminApi;
  }

  async getAllBiodata(): Promise<any> {
    return await this.adminApi.getAllBiodata();
  }

  async getBiodataById(id: string): Promise<any> {
    return await this.adminApi.getBiodataById(id);
  }

  async deleteBiodataById(id: string): Promise<void> {
    return await this.adminApi.deleteBiodataById(id);
  }

  async getStatistics(): Promise<any> {
    return await this.adminApi.getStatistics();
  }
}