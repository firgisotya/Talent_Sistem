import type { IBiodataRepository } from "@/core/repositories";

export class GetBiodataByIdUseCase {
  private biodataRepository: IBiodataRepository;

  constructor(biodataRepository: IBiodataRepository) {
    this.biodataRepository = biodataRepository;
  }

  async execute(id: string): Promise<any> {
    return await this.biodataRepository.getBiodataById(id);
  }
}