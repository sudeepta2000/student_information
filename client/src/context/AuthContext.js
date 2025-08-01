import React, { createContext, useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

// Create the context
export const AuthContext = createContext({
  isAuthenticated: false,
  user: null,
  loading: true,
  setIsAuthenticated: () => { },
  logout: () => { },
  checkAuth: () => { },
  login: () => { }
});

// Create the context provider
export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // API Base URL
  const API_BASE_URL =  process.env.REACT_APP_API_URL;

  // Set up axios defaults
  axios.defaults.withCredentials = true;
  
  // Add auth token to requests if available
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, [isAuthenticated]);

  // Function to handle authentication failure
  const handleAuthFailure = useCallback(() => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('authToken');
    localStorage.removeItem('adminInfo');
  }, []);

  // Function to check if user is authenticated - moved before useEffect and wrapped in useCallback
  const checkAuth = useCallback(async () => {
    try {
      setLoading(true);
      
      // First check if we have a token in localStorage
      const token = localStorage.getItem('authToken');
      if (!token) {
        setIsAuthenticated(false);
        setUser(null);
        setLoading(false);
        return;
      }
      
      // Set the token in the headers
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      
      const res = await axios.get(`${API_BASE_URL}/auth/is-auth`, {
        withCredentials: true
      });

      if (res.data.success) {
        setIsAuthenticated(true);
        if (res.data.user) {
          setUser(res.data.user);
        }
      } else {
        handleAuthFailure();
      }
    } catch (error) {
      console.error("Authentication check failed:", error);
      handleAuthFailure();
    } finally {
      setLoading(false);
    }
  }, [handleAuthFailure, API_BASE_URL]);
  
  // Check authentication status on initial load
  useEffect(() => {
    checkAuth();
  }, [checkAuth]);
  
  // Function to handle login
  const login = async (credentials) => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/login`, credentials, {
        withCredentials: true
      });

      if (res.data.success && res.data.token) {
        localStorage.setItem('authToken', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        
        if (res.data.user) {
          setUser(res.data.user);
        }
        
        setIsAuthenticated(true);
        toast.success("Logged in successfully");
        return true;
      } else {
        toast.error(res.data.message || "Login failed");
        return false;
      }
    } catch (error) {
      console.error("Login failed:", error);
      toast.error(error.response?.data?.message || "Login failed. Please try again.");
      return false;
    }
  };

  // Function to handle logout
  const logout = async () => {
    try {
      const res = await axios.post(`${API_BASE_URL}/auth/logout`, {}, {
        withCredentials: true
      });

      handleAuthFailure();
      toast.success(res.data?.message || "Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
      handleAuthFailure();
      toast.error("Logged out");
    }
  };

  // Create the context value
  const contextValue = { 
    isAuthenticated, 
    user, 
    loading, 
    setIsAuthenticated, 
    logout, 
    checkAuth,
    login
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;