// Validation functions
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  // At least 8 characters, 1 uppercase, 1 lowercase, 1 number
  const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{8,}$/;
  return passwordRegex.test(password);
};

export const validateName = (name: string): boolean => {
  // At least 2 characters, only letters, spaces, hyphens, and apostrophes
  const nameRegex = /^[a-zA-Z\s\-'\.]{2,50}$/;
  return nameRegex.test(name);
};

export const validatePhone = (phone: string): boolean => {
  // Basic phone number validation (adjust as needed)
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

// Form validation utilities
export interface ValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateForm = (formData: Record<string, any>, rules: Record<string, ((value: any) => boolean)[]>): ValidationResult => {
  const errors: string[] = [];
  
  for (const field in rules) {
    const value = formData[field];
    const fieldRules = rules[field];
    
    for (const rule of fieldRules) {
      if (!rule(value)) {
        errors.push(`${field} is invalid`);
        break; // Stop checking other rules for this field once one fails
      }
    }
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

// Validation utility for specific use cases
export const validateBiodata = (biodata: any): ValidationResult => {
  const rules = {
    fullName: [validateRequired, validateName],
    email: [validateRequired, validateEmail],
    phone: [validatePhone] // phone is not required but if provided, should be valid
  };
  
  return validateForm({ 
    fullName: biodata.personalInfo?.fullName, 
    email: biodata.personalInfo?.email,
    phone: biodata.personalInfo?.phone 
  }, rules);
};