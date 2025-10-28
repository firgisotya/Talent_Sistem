export interface IBiodataRepository {
  createBiodata(biodataData: any): Promise<any>;
  getBiodata(userId: string): Promise<any>;
  getAllBiodata(): Promise<any>;
  getBiodataById(id: string): Promise<any>;
  updateBiodata(id: string, biodataData: any): Promise<any>;
  deleteBiodata(id: string): Promise<void>;
}