import type { IPositionRepository } from "@/core/repositories";


export class CreatePositionUseCase {
  private positionRepository: IPositionRepository;

  constructor(positionRepository: IPositionRepository) {
    this.positionRepository = positionRepository;
  }

  async execute(positionData: any): Promise<any> {
    return await this.positionRepository.createPosition(positionData);
  }
}