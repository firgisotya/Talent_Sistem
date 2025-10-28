import type { IBiodataRepository } from "@/core/repositories";

export class DeleteBiodataUseCase {
  private biodataRepository: IBiodataRepository;

  constructor(biodataRepository: IBiodataRepository) {
    this.biodataRepository = biodataRepository;
  }

  async execute(id: string): Promise<void> {
    return await this.biodataRepository.deleteBiodata(id);
  }
}