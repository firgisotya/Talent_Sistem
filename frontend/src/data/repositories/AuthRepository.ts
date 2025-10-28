
import type { IAuthRepository } from '@/core/repositories';
import { AuthApi } from '../datasources/api/AuthApi';

export class AuthRepository implements IAuthRepository {
  private authApi: AuthApi;

  constructor(authApi: AuthApi) {
    this.authApi = authApi;
  }

  async login(email: string, password: string): Promise<any> {
    return await this.authApi.login({ email, password });
  }

  async register(userData: any): Promise<any> {
    return await this.authApi.register(userData);
  }

  async logout(): Promise<void> {
    return await this.authApi.logout();
  }

  async getCurrentUser(): Promise<any> {
    return await this.authApi.getCurrentUser();
  }

  async refreshToken(): Promise<any> {
    return await this.authApi.refreshToken();
  }
}