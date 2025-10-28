// Environment configuration
export const ENV = {
  // API Base URL
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  
  // App environment
  NODE_ENV: import.meta.env.NODE_ENV || 'development',
  
  // Debug mode
  DEBUG: import.meta.env.VITE_DEBUG === 'true' || false,
  
  // Feature flags
  FEATURES: {
    ENABLE_ANALYTICS: import.meta.env.VITE_ENABLE_ANALYTICS === 'true' || false,
    ENABLE_LOGGING: import.meta.env.VITE_ENABLE_LOGGING === 'true' || true,
    ENABLE_MOCK_API: import.meta.env.VITE_ENABLE_MOCK_API === 'true' || false
  }
};

// Export default configuration
export default ENV;