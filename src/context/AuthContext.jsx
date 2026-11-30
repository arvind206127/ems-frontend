import { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('ems_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('ems_token'));
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('ems_token')));

  useEffect(() => {
    const verifyToken = async () => {
      const storedToken = localStorage.getItem('ems_token');
      if (!storedToken) {
        setLoading(false);
        return;
      }
      try {
        const { data } = await authService.getMe();
        if (data.success) {
          setUser(data.data);
          localStorage.setItem('ems_user', JSON.stringify(data.data));
        }
      } catch {
        localStorage.removeItem('ems_token');
        localStorage.removeItem('ems_user');
        setToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifyToken();
  }, []);

  const login = async (credentials) => {
    const { data } = await authService.login(credentials);
    if (data.success) {
      localStorage.setItem('ems_token', data.token);
      localStorage.setItem('ems_user', JSON.stringify(data.data));
      setToken(data.token);
      setUser(data.data);
    }
    return data;
  };

  const register = async (userData) => {
    const { data } = await authService.register(userData);
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch {
      // ignore logout API failure
    } finally {
      localStorage.removeItem('ems_token');
      localStorage.removeItem('ems_user');
      setToken(null);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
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

export default AuthContext;
