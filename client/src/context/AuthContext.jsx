import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = [
  { id: 1, name: 'Demo User', email: 'demo@prabhu.in', phone: '9876543210', role: 'customer' },
  { id: 2, name: 'Admin User', email: 'admin@prabhu.in', phone: '9876543211', role: 'admin' },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('prabhu_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
    setLoading(false);
  }, []);

  const login = useCallback(async (email, password) => {
    // Mock login — replace with API call later
    const found = MOCK_USERS.find(u => u.email === email);
    if (found && password.length >= 4) {
      setUser(found);
      localStorage.setItem('prabhu_user', JSON.stringify(found));
      return { success: true };
    }
    return { success: false, error: 'Invalid credentials' };
  }, []);

  const register = useCallback(async ({ name, email, phone, password }) => {
    // Mock register
    const newUser = { id: Date.now(), name, email, phone, role: 'customer' };
    setUser(newUser);
    localStorage.setItem('prabhu_user', JSON.stringify(newUser));
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('prabhu_user');
  }, []);

  const value = { user, loading, login, register, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
