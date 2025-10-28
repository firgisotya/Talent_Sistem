import type { IBiodataRepository } from "@/core/repositories";

export class UpdateBiodataUseCase {
  private biodataRepository: IBiodataRepository;

  constructor(biodataRepository: IBiodataRepository) {
    this.biodataRepository = biodataRepository;
  }

  async execute(id: string, biodataData: any): Promise<any> {
    return await this.biodataRepository.updateBiodata(id, biodataData);
  }
}