import type { IAuthRepository } from "@/core/repositories";

export class LoginUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(email: string, password: string): Promise<any> {
    return await this.authRepository.login(email, password);
  }
}