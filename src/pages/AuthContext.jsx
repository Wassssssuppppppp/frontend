import React, { createContext, useState, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem('authToken');
    if (savedToken) {
      setToken(savedToken);
      try {
        const decoded = jwtDecode(savedToken);
        setRole(decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || null);
      } catch {
        setRole(null);
      }
    }
  }, []);

  const login = (token) => {
    localStorage.setItem('authToken', token);
    setToken(token);
    try {
      const decoded = jwtDecode(token);
      setRole(decoded['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'] || decoded.role || null);
    } catch {
      setRole(null);
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    setToken(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ token, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
