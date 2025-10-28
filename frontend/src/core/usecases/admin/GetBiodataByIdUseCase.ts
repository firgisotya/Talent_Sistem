import type { IAdminRepository } from "@/core/repositories";


export class GetBiodataByIdUseCase {
  private adminRepository: IAdminRepository;

  constructor(adminRepository: IAdminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(id: string): Promise<any> {
    return await this.adminRepository.getBiodataById(id);
  }
}