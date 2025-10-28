import { injectable, inject } from 'inversify';
import { TYPES } from '../../../di/types';
import type { IPositionRepository } from '@/core/repositories';
import type { Position } from '@/types';

@injectable()
export class GetAllPositionsUseCase {
  constructor(
    @inject(TYPES.IPositionRepository) private positionRepository: IPositionRepository
  ) {}

  async execute(): Promise<Position[]> {
    return await this.positionRepository.getAll();
  }
}