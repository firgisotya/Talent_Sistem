import { useState, useEffect } from 'react';
import { LoginUseCase, RegisterUseCase, GetProfileUseCase } from '../../core/usecases/auth';

interface UseAuthProps {
  loginUseCase: LoginUseCase;
  registerUseCase: RegisterUseCase;
  getProfileUseCase: GetProfileUseCase;
}

export const useAuth = ({ loginUseCase, registerUseCase, getProfileUseCase }: UseAuthProps) => {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is already logged in (from localStorage, for example)
    const token = localStorage.getItem('access_token');
    if (token) {
      fetchUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      const result = await loginUseCase.execute(email, password);
      localStorage.setItem('access_token', result.data.token);
      setUser(result.data.user);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login failed');
      throw err;
    }
  };

  const register = async (userData: any) => {
    try {
      setError(null);
      const result = await registerUseCase.execute(userData);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
      throw err;
    }
  };

  const fetchUserProfile = async () => {
    try {
      setError(null);
      const result = await getProfileUseCase.execute();
      setUser(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user profile');
      localStorage.removeItem('access_token');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('access_token');
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    refetch: fetchUserProfile
  };
};