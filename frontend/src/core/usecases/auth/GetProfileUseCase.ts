import type { IAuthRepository } from "@/core/repositories";


export class GetProfileUseCase {
  private authRepository: IAuthRepository;

  constructor(authRepository: IAuthRepository) {
    this.authRepository = authRepository;
  }

  async execute(): Promise<any> {
    return await this.authRepository.getCurrentUser();
  }
}