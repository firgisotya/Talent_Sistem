// Define dependency injection tokens/types
export const TYPES = {
  // Repositories
  IAuthRepository: Symbol('IAuthRepository'),
  IBiodataRepository: Symbol('IBiodataRepository'),
  IPositionRepository: Symbol('IPositionRepository'),
  IAdminRepository: Symbol('IAdminRepository'),

  // Data Sources
  AuthApi: Symbol('AuthApi'),
  BiodataApi: Symbol('BiodataApi'),
  PositionApi: Symbol('PositionApi'),
  AdminApi: Symbol('AdminApi'),

  // Use Cases
  LoginUseCase: Symbol('LoginUseCase'),
  RegisterUseCase: Symbol('RegisterUseCase'),
  GetProfileUseCase: Symbol('GetProfileUseCase'),
  CreateBiodataUseCase: Symbol('CreateBiodataUseCase'),
  GetBiodataUseCase: Symbol('GetBiodataUseCase'),
  UpdateBiodataUseCase: Symbol('UpdateBiodataUseCase'),
  DeleteBiodataUseCase: Symbol('DeleteBiodataUseCase'),
  GetAllPositionsUseCase: Symbol('GetAllPositionsUseCase'),
  CreatePositionUseCase: Symbol('CreatePositionUseCase'),
  UpdatePositionUseCase: Symbol('UpdatePositionUseCase'),
  DeletePositionUseCase: Symbol('DeletePositionUseCase'),
  GetAllBiodataUseCase: Symbol('GetAllBiodataUseCase'),
  GetBiodataByIdUseCase: Symbol('GetBiodataByIdUseCase'),
  DeleteBiodataByIdUseCase: Symbol('DeleteBiodataByIdUseCase'),
  GetStatisticsUseCase: Symbol('GetStatisticsUseCase'),

  // API Client
  ApiClient: Symbol('ApiClient')
};

// Define interfaces for dependency injection
export interface IContainer {
  get<T>(token: symbol): T;
  register<T>(token: symbol, provider: () => T): void;
  resolve<T>(token: symbol): T;
}