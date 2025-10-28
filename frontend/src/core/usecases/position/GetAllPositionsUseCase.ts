import type { IPositionRepository } from "@/core/repositories";

export class GetAllPositionsUseCase {
  private positionRepository: IPositionRepository;

  constructor(positionRepository: IPositionRepository) {
    this.positionRepository = positionRepository;
  }

  async execute(): Promise<any> {
    return await this.positionRepository.getAllPositions();
  }
}