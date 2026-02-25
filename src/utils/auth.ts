/**
 * Frontend Authentication Utilities
 * 
 * DEMO PURPOSE ONLY - Not for production use.
 * This provides a structured auth system for academic demonstration.
 */

import type { User } from '../types/Leave';

// Storage keys
const STORAGE_KEYS = {
  USERS: 'lms_users',
  CURRENT_USER: 'lms_current_user',
  USER_ROLE: 'lms_user_role',
  USER_NAME: 'lms_user_name',
  USER_EMAIL: 'lms_user_email',
} as const;

// Default admin credentials (stored in env for demo purposes)
const DEFAULT_ADMIN = {
  email: 'admin@college.edu',
  userId: 'ADMIN-001',
  fullName: 'System Administrator',
  mobileNumber: '0000000000',
  role: 'admin' as const,
  accountStatus: 'Active' as const,
  leaveBalance: { casual: 0, medical: 0 },
  lastResetMonth: new Date().getMonth(),
  lastResetYear: new Date().getFullYear(),
};

/**
 * Simple hash function for demo purposes
 * Note: This is NOT cryptographically secure - for demo structure only
 */
const hashPassword = (password: string): string => {
  let hash = 0;
  const salt = 'lms_demo_salt_2026';
  const salted = salt + password + salt;
  
  for (let i = 0; i < salted.length; i++) {
    const char = salted.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  
  return `demo_${Math.abs(hash).toString(16)}_${btoa(salted).slice(0, 8)}`;
};

/**
 * Verify password against stored hash
 */
const verifyPassword = (password: string, storedHash: string): boolean => {
  return hashPassword(password) === storedHash;
};

/**
 * Initialize default admin account if not exists
 */
export const initializeAdmin = (): void => {
  const users = getAllUsers();
  const adminExists = users.some((u: User) => u.email === DEFAULT_ADMIN.email);
  
  if (!adminExists) {
    const adminUser: User = {
      ...DEFAULT_ADMIN,
      password: hashPassword('admin123'), // Default demo password
    };
    users.push(adminUser);
    saveAllUsers(users);
    console.log('[Auth] Default admin account created');
  }
};

/**
 * Get all users from storage
 */
export const getAllUsers = (): User[] => {
  try {
    const usersStr = localStorage.getItem(STORAGE_KEYS.USERS);
    return usersStr ? JSON.parse(usersStr) : [];
  } catch {
    return [];
  }
};

/**
 * Save all users to storage
 */
export const saveAllUsers = (users: User[]): void => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

/**
 * Find user by email
 */
export const findUserByEmail = (email: string): User | undefined => {
  const users = getAllUsers();
  return users.find((u: User) => u.email === email);
};

/**
 * Authenticate user with email and password
 */
export const authenticate = (email: string, password: string): { success: boolean; user?: User; message?: string } => {
  const user = findUserByEmail(email);
  
  if (!user) {
    return { success: false, message: 'Invalid email or password.' };
  }
  
  if (user.accountStatus !== 'Active') {
    return { success: false, message: 'Account is deactivated. Contact admin.' };
  }
  
  if (!verifyPassword(password, user.password || '')) {
    return { success: false, message: 'Invalid email or password.' };
  }
  
  return { success: true, user };
};

/**
 * Register new user
 */
export const registerUser = (userData: {
  userId: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  password: string;
}): { success: boolean; user?: User; message?: string } => {
  const users = getAllUsers();
  
  if (users.some((u: User) => u.email === userData.email)) {
    return { success: false, message: 'User with this email already exists!' };
  }
  
  const newUser: User = {
    userId: userData.userId,
    fullName: userData.fullName,
    email: userData.email,
    mobileNumber: userData.mobileNumber,
    password: hashPassword(userData.password),
    role: 'staff',
    accountStatus: 'Active',
    leaveBalance: { casual: 5, medical: 10 },
    lastResetMonth: new Date().getMonth(),
    lastResetYear: new Date().getFullYear(),
  };
  
  users.push(newUser);
  saveAllUsers(users);
  
  return { success: true, user: newUser };
};

/**
 * Reset user password
 */
export const resetPassword = (email: string, newPassword: string): { success: boolean; message: string } => {
  const users = getAllUsers();
  const userIndex = users.findIndex((u: User) => u.email === email);

  if (userIndex === -1) {
    return { success: false, message: 'User not found.' };
  }

  users[userIndex].password = hashPassword(newPassword);
  saveAllUsers(users);

  return { success: true, message: 'Password reset successfully!' };
};

/**
 * Update user in storage
 */
export const updateUser = (updatedUser: User): void => {
  const users = getAllUsers();
  const updatedUsers = users.map((u: User) => 
    u.email === updatedUser.email ? updatedUser : u
  );
  saveAllUsers(updatedUsers);
};

/**
 * Set current session
 */
export const setSession = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.USER_ROLE, user.role);
  localStorage.setItem(STORAGE_KEYS.USER_NAME, user.fullName);
  localStorage.setItem(STORAGE_KEYS.USER_EMAIL, user.email);
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
};

/**
 * Get current session user
 */
export const getCurrentSessionUser = (): User | null => {
  try {
    const email = localStorage.getItem(STORAGE_KEYS.USER_EMAIL);
    if (!email) return null;
    
    const user = findUserByEmail(email);
    return user || null;
  } catch {
    return null;
  }
};

/**
 * Clear current session
 */
export const clearSession = (): void => {
  localStorage.removeItem(STORAGE_KEYS.USER_ROLE);
  localStorage.removeItem(STORAGE_KEYS.USER_NAME);
  localStorage.removeItem(STORAGE_KEYS.USER_EMAIL);
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
};

/**
 * Check if user is logged in
 */
export const isLoggedIn = (): boolean => {
  return !!localStorage.getItem(STORAGE_KEYS.USER_EMAIL);
};

/**
 * Get current user role
 */
export const getUserRole = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.USER_ROLE);
};
