import type { IAdminRepository } from "@/core/repositories";


export class DeleteBiodataByIdUseCase {
  private adminRepository: IAdminRepository;

  constructor(adminRepository: IAdminRepository) {
    this.adminRepository = adminRepository;
  }

  async execute(id: string): Promise<void> {
    return await this.adminRepository.deleteBiodataById(id);
  }
}