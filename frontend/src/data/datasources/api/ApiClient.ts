// ApiClient.ts
import axios, { type AxiosInstance } from 'axios';

class ApiClient {
  private client: AxiosInstance;

  constructor(baseURL: string) {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor to include token
    this.client.interceptors.request.use(
      (config) => {
        const token = localStorage.getItem('access_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Add response interceptor to handle errors
    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized error, maybe redirect to login
          localStorage.removeItem('access_token');
          window.location.href = '/login';
        }
        return Promise.reject(error);
      }
    );
  }

  get(path: string, config?: any) {
    return this.client.get(path, config);
  }

  post(path: string, data?: any, config?: any) {
    return this.client.post(path, data, config);
  }

  put(path: string, data?: any, config?: any) {
    return this.client.put(path, data, config);
  }

  patch(path: string, data?: any, config?: any) {
    return this.client.patch(path, data, config);
  }

  delete(path: string, config?: any) {
    return this.client.delete(path, config);
  }
}

export default ApiClient;