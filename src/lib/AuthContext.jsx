// AuthContext.jsx

import { createContext, useState, useContext, useEffect } from "react";
import { userLogin as apiUserLogin, adminLogin as apiAdminLogin, register as registerApi, getUserProfile, setAuthToken } from "./api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Check if user is already logged in on component mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setAuthToken(token);
      fetchUserProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const fetchUserProfile = async () => {
    try {
      const response = await getUserProfile();
      setUser(response.data);
      setIsAuthenticated(true);
    } catch (error) {
      console.error("Error fetching user profile:", error);
      localStorage.removeItem('token');
      setAuthToken(null);
    } finally {
      setLoading(false);
    }
  };

  // These functions use the imported API functions with renamed imports
  const userLogin = async (email, password) => {
    try {
      const response = await apiUserLogin({ email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userRole', response.data.user.role);
        setAuthToken(response.data.token);
        setUser(response.data.user);
        setIsAuthenticated(true);
        return { success: true, user: response.data.user };
      }
      return { success: false, message: "Invalid login response" };
    } catch (error) {
      console.error("User login error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Giriş yapılırken bir hata oluştu.",
      };
    }
  };

  const adminLogin = async (email, password) => {
    try {
      const response = await apiAdminLogin({ email, password });
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('userRole', response.data.user.role);
        setAuthToken(response.data.token);
        setUser(response.data.user);
        setIsAuthenticated(true);
        return { success: true, user: response.data.user };
      }
      return { success: false, message: "Invalid login response" };
    } catch (error) {
      console.error("Admin login error:", error);
      return {
        success: false,
        message: error.response?.data?.message || "Giriş yapılırken bir hata oluştu.",
      };
    }
  };
  
  // Generic login function that calls the appropriate login method
  const login = async (email, password, isAdmin = false) => {
    return isAdmin ? adminLogin(email, password) : userLogin(email, password);
  };

  const register = async (userData) => {
    try {
      const response = await registerApi(userData);
      return { success: true, data: response.data };
    } catch (error) {
      console.error("Registration error:", error);
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Kayıt olurken bir hata oluştu.",
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userRole');
    setAuthToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        loading,
        login,
        userLogin,
        adminLogin,
        register,
        logout,
        email,
        setEmail,
        password,
        setPassword,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
