// Response utility functions for consistent API responses
interface SuccessResponse {
  success: true;
  message: string;
  data?: any;
}

interface ErrorResponse {
  success: false;
  message: string;
  error?: any;
}

// Success response
export const successResponse = (
  message: string,
  data?: any,
  statusCode: number = 200
): SuccessResponse => {
  return {
    success: true,
    message,
    ...(data && { data }),
  };
};

// Error response
export const errorResponse = (
  message: string,
  error?: any,
  statusCode: number = 500
): ErrorResponse => {
  return {
    success: false,
    message,
    ...(error && { error }),
  };
};

// Standard API response structure
export const apiResponse = (
  success: boolean,
  message: string,
  data?: any,
  error?: any
) => {
  return {
    success,
    message,
    ...(data && { data }),
    ...(error && { error }),
  };
};