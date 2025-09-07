
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  // In a real application, this would involve a call to a Google Sign-In API.
  // For this demo, we are simulating a successful login with a mock user.
  const login = () => {
    const mockUser: User = {
      name: 'Demo User',
      email: 'demo.user@example.com',
      // Using a service to generate a consistent, colorful avatar from initials
      picture: `https://api.dicebear.com/8.x/initials/svg?seed=Demo%20User&backgroundColor=00897b,00acc1,26a69a,26c6da,4db6ac,80cbc4,a7ffeb&backgroundType=gradientLinear`, 
    };
    setUser(mockUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
