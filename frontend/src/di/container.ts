
import { 
  AuthRepository, 
  BiodataRepository, 
  PositionRepository, 
  AdminRepository 
} from '../data/repositories';
import ApiClient from '../data/datasources/api/ApiClient';
import { AuthApi, BiodataApi, PositionApi, AdminApi } from '../data/datasources/api';
import { 
  LoginUseCase, 
  RegisterUseCase, 
  GetProfileUseCase 
} from '../core/usecases/auth';
import { 
  CreateBiodataUseCase, 
  GetBiodataUseCase, 
  UpdateBiodataUseCase, 
  DeleteBiodataUseCase 
} from '../core/usecases/biodata';
import { 
  GetAllPositionsUseCase, 
  CreatePositionUseCase, 
  UpdatePositionUseCase, 
  DeletePositionUseCase 
} from '../core/usecases/position';
import { 
  GetAllBiodataUseCase, 
  GetBiodataByIdUseCase, 
  DeleteBiodataByIdUseCase, 
  GetStatisticsUseCase 
} from '../core/usecases/admin';
import type { IAdminRepository, IAuthRepository, IBiodataRepository, IPositionRepository } from '@/core/repositories';

// Create a simple dependency injection container
class DIContainer {
  private apiClient: ApiClient;

  constructor() {
    // Initialize the API client with the base URL from environment
    // Use VITE_API_URL to match .env.example
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
    this.apiClient = new ApiClient(apiUrl);
  }

  // Data Sources
  get authApi() {
    return new AuthApi(this.apiClient);
  }

  get biodataApi() {
    return new BiodataApi(this.apiClient);
  }

  get positionApi() {
    return new PositionApi(this.apiClient);
  }

  get adminApi() {
    return new AdminApi(this.apiClient);
  }

  // Repositories
  get authRepository(): IAuthRepository {
    return new AuthRepository(this.authApi);
  }

  get biodataRepository(): IBiodataRepository {
    return new BiodataRepository(this.biodataApi);
  }

  get positionRepository(): IPositionRepository {
    return new PositionRepository(this.positionApi);
  }

  get adminRepository(): IAdminRepository {
    return new AdminRepository(this.adminApi);
  }

  // Use Cases
  get loginUseCase() {
    return new LoginUseCase(this.authRepository);
  }

  get registerUseCase() {
    return new RegisterUseCase(this.authRepository);
  }

  get getProfileUseCase() {
    return new GetProfileUseCase(this.authRepository);
  }

  get createBiodataUseCase() {
    return new CreateBiodataUseCase(this.biodataRepository);
  }

  get getBiodataUseCase() {
    return new GetBiodataUseCase(this.biodataRepository);
  }

  get updateBiodataUseCase() {
    return new UpdateBiodataUseCase(this.biodataRepository);
  }

  get deleteBiodataUseCase() {
    return new DeleteBiodataUseCase(this.biodataRepository);
  }

  get getAllPositionsUseCase() {
    return new GetAllPositionsUseCase(this.positionRepository);
  }

  get createPositionUseCase() {
    return new CreatePositionUseCase(this.positionRepository);
  }

  get updatePositionUseCase() {
    return new UpdatePositionUseCase(this.positionRepository);
  }

  get deletePositionUseCase() {
    return new DeletePositionUseCase(this.positionRepository);
  }

  get getAllBiodataUseCase() {
    return new GetAllBiodataUseCase(this.adminRepository);
  }

  get getBiodataByIdUseCase() {
    return new GetBiodataByIdUseCase(this.adminRepository);
  }

  get deleteBiodataByIdUseCase() {
    return new DeleteBiodataByIdUseCase(this.adminRepository);
  }

  get getStatisticsUseCase() {
    return new GetStatisticsUseCase(this.adminRepository);
  }
}

// Create a singleton instance of the container
export const diContainer = new DIContainer();

// Export types for dependency injection
export default DIContainer;