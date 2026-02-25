import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { User } from '../types/Leave';
import {
  initializeAdmin,
  authenticate,
  registerUser,
  setSession,
  getCurrentSessionUser,
  clearSession,
} from '../utils/auth';

interface AuthContextType {
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isLoading: boolean;
  login: (email: string, password: string) => { success: boolean; user?: User; message?: string };
  register: (data: { userId: string; fullName: string; email: string; mobileNumber: string; password: string }) => { success: boolean; message?: string };
  logout: () => void;
  updateProfile: (updatedData: Partial<User>) => { success: boolean; message?: string };
  isAdmin: () => boolean;
  isStaff: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize admin account on mount (once)
  useEffect(() => {
    initializeAdmin();
  }, []);

  // Restore session on mount
  useEffect(() => {
    const user = getCurrentSessionUser();
    setCurrentUser(user);
    setIsLoading(false);
  }, []);

  const login = (email: string, password: string): { success: boolean; user?: User; message?: string } => {
    const result = authenticate(email, password);
    
    if (result.success && result.user) {
      setSession(result.user);
      setCurrentUser(result.user);
    }
    
    return result;
  };

  const register = (data: {
    userId: string;
    fullName: string;
    email: string;
    mobileNumber: string;
    password: string;
  }): { success: boolean; message?: string } => {
    const result = registerUser(data);
    
    if (result.success && result.user) {
      setSession(result.user);
      setCurrentUser(result.user);
    }
    
    return result;
  };

  const logout = (): void => {
    clearSession();
    setCurrentUser(null);
  };

  const updateProfile = (updatedData: Partial<User>): { success: boolean; message?: string } => {
    if (!currentUser) {
      return { success: false, message: 'Not logged in' };
    }

    const users = JSON.parse(localStorage.getItem('lms_users') || '[]');
    const userIndex = users.findIndex((u: User) => u.email === currentUser.email);

    if (userIndex === -1) {
      return { success: false, message: 'User not found' };
    }

    const updatedUser = { ...currentUser, ...updatedData };
    users[userIndex] = updatedUser;
    localStorage.setItem('lms_users', JSON.stringify(users));
    
    // Update session storage
    if (updatedData.fullName) localStorage.setItem('lms_user_name', updatedData.fullName);
    if (updatedData.email) localStorage.setItem('lms_user_email', updatedData.email);
    
    setCurrentUser(updatedUser);
    localStorage.setItem('lms_current_user', JSON.stringify(updatedUser));

    return { success: true };
  };

  const isAdmin = (): boolean => {
    return currentUser?.role === 'admin';
  };

  const isStaff = (): boolean => {
    return currentUser?.role === 'staff';
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      setCurrentUser,
      isLoading,
      login,
      register,
      logout,
      updateProfile,
      isAdmin,
      isStaff,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
