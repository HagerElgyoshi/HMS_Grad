import React, { createContext, useContext, useState, useCallback } from 'react';
import { User, UserRole } from '@/types';
import { mockUsers, loginCredentials } from '@/data/mockData';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (usernameOrId: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
  changePassword: (currentPassword: string, newPassword: string) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem('hms_user');
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (usernameOrId: string, password: string): Promise<{ success: boolean; error?: string }> => {
    const credentials = loginCredentials[usernameOrId];
    
    if (!credentials) {
      return { success: false, error: 'Invalid username or National ID' };
    }

    if (credentials.password !== password) {
      return { success: false, error: 'Invalid password' };
    }

    const foundUser = mockUsers.find(u => u.id === credentials.userId);
    
    if (!foundUser) {
      return { success: false, error: 'User not found' };
    }

    if (foundUser.status === 'inactive') {
      return { success: false, error: 'Account is deactivated. Please contact administrator.' };
    }

    setUser(foundUser);
    localStorage.setItem('hms_user', JSON.stringify(foundUser));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('hms_user');
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates };
      setUser(updatedUser);
      localStorage.setItem('hms_user', JSON.stringify(updatedUser));
    }
  }, [user]);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string): Promise<{ success: boolean; error?: string }> => {
    // In a real app, this would validate against backend
    if (currentPassword === newPassword) {
      return { success: false, error: 'New password must be different from current password' };
    }
    if (newPassword.length < 6) {
      return { success: false, error: 'Password must be at least 6 characters' };
    }
    // Mock success
    return { success: true };
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, updateProfile, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const getRoleDashboardPath = (role: UserRole): string => {
  const paths: Record<UserRole, string> = {
    admin: '/admin',
    doctor: '/doctor',
    nurse: '/nurse',
    receptionist: '/receptionist',
    pharmacist: '/pharmacist',
    accountant: '/accountant',
    technician: '/technician',
    patient: '/patient',
  };
  return paths[role];
};
