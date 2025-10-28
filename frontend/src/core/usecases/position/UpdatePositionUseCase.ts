import type { IPositionRepository } from "@/core/repositories";

export class UpdatePositionUseCase {
  private positionRepository: IPositionRepository;

  constructor(positionRepository: IPositionRepository) {
    this.positionRepository = positionRepository;
  }

  async execute(id: string, positionData: any): Promise<any> {
    return await this.positionRepository.updatePosition(id, positionData);
  }
}