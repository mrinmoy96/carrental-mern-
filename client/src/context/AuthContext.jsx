import { createContext, useState, useEffect, useCallback } from 'react';
import api from '../utils/api';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });
  const [role, setRole]       = useState(() => localStorage.getItem('role') || null);
  const [token, setToken]     = useState(() => localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(true);

  /* Verify token on mount */
  useEffect(() => {
    const verify = async () => {
      if (!token) { setLoading(false); return; }
      try {
        const { data } = await api.get('/auth/me');
        setUser(data.user);
        setRole(data.role);
      } catch {
        clearAuth();
      } finally {
        setLoading(false);
      }
    };
    verify();
  }, []);

  const saveAuth = (token, user, role) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user',  JSON.stringify(user));
    localStorage.setItem('role',  role);
    setToken(token);
    setUser(user);
    setRole(role);
  };

  const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    setToken(null);
    setUser(null);
    setRole(null);
  };

  const login = useCallback(async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });
    saveAuth(data.token, data.user, data.role);
    return data;
  }, []);

  const registerCustomer = useCallback(async (formData) => {
    const { data } = await api.post('/auth/register/customer', formData);
    saveAuth(data.token, data.user, data.role);
    return data;
  }, []);

  const registerAgency = useCallback(async (formData) => {
    const { data } = await api.post('/auth/register/agency', formData);
    saveAuth(data.token, data.user, data.role);
    return data;
  }, []);

  const logout = useCallback(() => {
    clearAuth();
  }, []);

  const isLoggedIn   = !!token;
  const isCustomer   = role === 'customer';
  const isAgency     = role === 'agency';

  return (
    <AuthContext.Provider value={{
      user, role, token, loading,
      isLoggedIn, isCustomer, isAgency,
      login, logout, registerCustomer, registerAgency,
    }}>
      {children}
    </AuthContext.Provider>
  );
}
