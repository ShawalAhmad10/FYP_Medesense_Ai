// src/hooks/useUserAuth.js
import { useState, useCallback } from 'react';

export function useUserAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('medsense_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 'usr_001',
          name: 'Ahmad Hassan',
          email,
          avatar: null,
          phone: '+92 300 1234567',
          joinedAt: '2025-11-15',
        };
        setUser(mockUser);
        localStorage.setItem('medsense_user', JSON.stringify(mockUser));
        setIsLoading(false);
        resolve(mockUser);
      }, 1200);
    });
  }, []);

  const register = useCallback(async (data) => {
    setIsLoading(true);
    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = {
          id: 'usr_' + Date.now(),
          name: data.name,
          email: data.email,
          avatar: null,
          phone: data.phone || '',
          joinedAt: new Date().toISOString().slice(0, 10),
        };
        setUser(mockUser);
        localStorage.setItem('medsense_user', JSON.stringify(mockUser));
        setIsLoading(false);
        resolve(mockUser);
      }, 1200);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('medsense_user');
  }, []);

  return { login, register, logout, isLoading, user, isAuthenticated: !!user };
}
