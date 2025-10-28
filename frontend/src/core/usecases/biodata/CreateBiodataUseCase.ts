import type { IBiodataRepository } from "@/core/repositories";


export class CreateBiodataUseCase {
  private biodataRepository: IBiodataRepository;

  constructor(biodataRepository: IBiodataRepository) {
    this.biodataRepository = biodataRepository;
  }

  async execute(biodataData: any): Promise<any> {
    return await this.biodataRepository.createBiodata(biodataData);
  }
}