
// Validation helpers
export const validateFullName = (value: string, required: boolean = true, minLength: number = 2, maxLength: number = 50): string => {
    const trimmed = value.trim();
    if (!trimmed && required) return 'Full Name is required';
    if (trimmed && trimmed.length < minLength) return `Name must be at least ${minLength} characters`;
    if (trimmed && trimmed.length > maxLength) return `Name must not exceed ${maxLength} characters`;
    if (trimmed && !/^[A-Za-z\s.-]+$/.test(trimmed)) return 'Name can only contain letters, spaces, dots, and hyphens';
    return trimmed ? 'Valid name.' : '';
};

export const validateEmailField = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return 'Email is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmed)) return 'Please enter a valid email address';
    return 'Email address is valid.';
};

export const validateMobileNumber = (value: string): string => {
    const trimmed = value.trim();
    if (!trimmed) return 'Mobile is required';
    const mobileRegex = /^[\+]?[1-9][\d]{0,15}$/;
    if (!mobileRegex.test(trimmed.replace(/\s/g, ''))) return 'Please enter a valid mobile number';
    return 'Valid mobile number.';
};

export const validatePasswordField = (value: string): string => {
    if (!value) return 'Password is required';
    if (value.length < 8) return 'Password must be at least 8 characters long';
    if (!/(?=.*[a-z])/.test(value)) return 'Password must contain at least one lowercase letter';
    if (!/(?=.*[A-Z])/.test(value)) return 'Password must contain at least one uppercase letter';
    if (!/(?=.*\d)/.test(value)) return 'Password must contain at least one number';
    if (!/(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/.test(value)) return 'Password must contain at least one special character';
    return 'Valid password.';
};

export const validateEmployeeId = (value: string, loginFlag: string): string => {
    if (loginFlag !== 'employee') return '';
    const trimmed = value.trim();
    if (!trimmed) return 'Employee ID is required for employee users';
    const empIdRegex = /^[A-Za-z0-9_-]{3,20}$/;
    if (!empIdRegex.test(trimmed)) return 'Employee ID must be 3-20 characters long and contain only letters, numbers, underscores, and hyphens';
    return 'Valid employee ID.';
};
