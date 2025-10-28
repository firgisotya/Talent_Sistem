import type { IPositionRepository } from "@/core/repositories";

export class DeletePositionUseCase {
  private positionRepository: IPositionRepository;

  constructor(positionRepository: IPositionRepository) {
    this.positionRepository = positionRepository;
  }

  async execute(id: string): Promise<void> {
    return await this.positionRepository.deletePosition(id);
  }
}