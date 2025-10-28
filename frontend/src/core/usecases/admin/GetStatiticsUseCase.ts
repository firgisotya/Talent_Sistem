import { injectable, inject } from 'inversify';
import { TYPES } from '../../../di/types';
import type { IAdminRepository } from '@/core/repositories';
import type { Statistics } from '@/core/entities';

@injectable()
export class GetStatisticsUseCase {
  constructor(
    @inject(TYPES.IAdminRepository) private adminRepository: IAdminRepository
  ) {}

  async execute(): Promise<Statistics> {
    return await this.adminRepository.getStatistics();
  }
}