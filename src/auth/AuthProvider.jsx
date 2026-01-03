import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem('user');
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  useEffect(() => {
    // Optionally, you could verify token with /auth/me here if desired
  }, []);

  const login = async (resultOrCredentials) => {
    // Accept either a backend Result object ({ accessToken, crmUser }) or a simple user
    if (!resultOrCredentials) return null;
    const userObj = resultOrCredentials.crmUser || resultOrCredentials;
    setUser(userObj);
    try { localStorage.setItem('user', JSON.stringify(userObj)); } catch (e) {}
    return userObj;
  };

  const logout = () => {
    setUser(null);
    try { localStorage.removeItem('user'); } catch (e) {}
    try { localStorage.removeItem('token'); } catch (e) {}
  };

  const value = { user, login, logout, isAuthenticated: !!user };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
