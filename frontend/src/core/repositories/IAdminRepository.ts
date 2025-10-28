export interface IAdminRepository {
  getAllBiodata(): Promise<any>;
  getBiodataById(id: string): Promise<any>;
  deleteBiodataById(id: string): Promise<void>;
  getStatistics(): Promise<any>;
}