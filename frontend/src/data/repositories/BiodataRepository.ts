
import type { IBiodataRepository } from '@/core/repositories';
import { BiodataApi } from '../datasources/api/BiodataApi';

export class BiodataRepository implements IBiodataRepository {
  private biodataApi: BiodataApi;

  constructor(biodataApi: BiodataApi) {
    this.biodataApi = biodataApi;
  }

  async createBiodata(biodataData: any): Promise<any> {
    return await this.biodataApi.createBiodata(biodataData);
  }

  async getBiodata(userId: string): Promise<any> {
    return await this.biodataApi.getBiodata(userId);
  }

  async getAllBiodata(): Promise<any> {
    return await this.biodataApi.getAllBiodata();
  }

  async getBiodataById(id: string): Promise<any> {
    return await this.biodataApi.getBiodataById(id);
  }

  async updateBiodata(id: string, biodataData: any): Promise<any> {
    return await this.biodataApi.updateBiodata(id, biodataData);
  }

  async deleteBiodata(id: string): Promise<void> {
    return await this.biodataApi.deleteBiodata(id);
  }
}