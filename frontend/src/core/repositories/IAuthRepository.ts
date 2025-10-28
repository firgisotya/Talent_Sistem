export interface IAuthRepository {
  login(email: string, password: string): Promise<any>;
  register(userData: any): Promise<any>;
  logout(): Promise<void>;
  getCurrentUser(): Promise<any>;
  refreshToken(): Promise<any>;
}