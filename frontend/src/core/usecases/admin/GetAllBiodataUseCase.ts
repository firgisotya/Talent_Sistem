import type { IAdminRepository } from "@/core/repositories";


export class GetAllBiodataUseCase {
  private adminRepository: IAdminRepository;

  constructor(adminRepository: IAdminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(): Promise<any> {
    return await this.adminRepository.getAllBiodata();
  }
}