import type { IAuthRepository } from "@/core/repositories";

export class RegisterUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(userData: any): Promise<any> {
    return await this.authRepository.register(userData);
  }
}