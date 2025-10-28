import ApiClient from './ApiClient';

export class AuthApi {
  private apiClient: ApiClient;

  constructor(apiClient: ApiClient) {
    this.apiClient = apiClient;
  }

  async login(credentials: { email: string; password: string }) {
    const response = await this.apiClient.post('/auth/login', credentials);
    // Store the token in localStorage
    if (response.data && response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  }

  async register(userData: any) {
    const response = await this.apiClient.post('/auth/register', userData);
    return response.data;
  }

  async logout() {
    const response = await this.apiClient.post('/auth/logout');
    // Remove the token from localStorage
    localStorage.removeItem('access_token');
    return response.data;
  }

  async getCurrentUser() {
    const response = await this.apiClient.get('/auth/profile');
    return response.data;
  }

  async refreshToken() {
    const response = await this.apiClient.post('/auth/refresh');
    // Update the token in localStorage
    if (response.data && response.data.access_token) {
      localStorage.setItem('access_token', response.data.access_token);
    }
    return response.data;
  }
}