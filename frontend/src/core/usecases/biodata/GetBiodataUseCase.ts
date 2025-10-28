import type { IBiodataRepository } from "@/core/repositories";

export class GetBiodataUseCase {
  private biodataRepository: IBiodataRepository;

  constructor(biodataRepository: IBiodataRepository) {
    this.biodataRepository = biodataRepository;
  }

  async execute(userId: string): Promise<any> {
    return await this.biodataRepository.getBiodata(userId);
  }
}