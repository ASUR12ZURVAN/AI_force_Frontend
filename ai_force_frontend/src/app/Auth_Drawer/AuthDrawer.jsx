"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  // Check authentication status on initial load
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    // In a real app, this would validate a token or session
    const token = localStorage.getItem("isLoggedIn");
    setIsAuthenticated(!!token);
  };

  const login = async (email, password) => {
    // Simulate a successful login
    if (email === "test@example.com" && password === "password") {
      localStorage.setItem("isLoggedIn", "true");
      setIsAuthenticated(true);
      return true;
    }
    throw new Error("Invalid credentials");
  };

  const signup = async (email, password) => {
    // Simulate a successful signup
    // In a real app, you would send this to an API
    console.log("Signing up with:", { email, password });
    return true;
  };

  const logout = () => {
    localStorage.removeItem("isLoggedIn");
    setIsAuthenticated(false);
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, signup, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
