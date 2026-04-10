import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Configure axios to include cookies in requests
  axios.defaults.withCredentials = true;

  // We can try to load user from localStorage if we save user details, 
  // currently backend sets cookie. But there's no /me route. 
  // We'll rely on localStorage for basic user info to persist state.
  useEffect(() => {
    const storedUser = localStorage.getItem('spotify_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('/api/auth/login', { email, password });
    if (res.data.user) {
        // Because backend just passes user ID in response, we might need a workaround for role
        // For now, we will store whatever backend gives us + email.
        const userData = { ...res.data.user, email };
        setUser(userData);
        localStorage.setItem('spotify_user', JSON.stringify(userData));
    }
    return res.data;
  };

  const register = async (username, email, password, role) => {
    const res = await axios.post('/api/auth/register', { username, email, password, role });
    if (res.data.user) {
        setUser(res.data.user);
        localStorage.setItem('spotify_user', JSON.stringify(res.data.user));
    }
    return res.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('spotify_user');
    // Usually call backend /api/auth/logout but backend doesn't have an explicit 
    // export in routes for it (it has it in controller but maybe not in routes).
    // Let's clear cookie browser side natively by replacing it or just ignore if it expires.
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
