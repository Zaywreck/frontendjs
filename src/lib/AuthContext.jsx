// AuthProvider.js

import { createContext, useState, useContext } from "react";
import axios from "axios";
import { baseUrlAuth } from "../lib/constants";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (email, password) => {
    try {
      console.log(email + " " + password + " " + baseUrlAuth); ;
      const response = await axios.post(baseUrlAuth + "/login", {
        email,
        password,
      });

      if (response.status === 200) {
        setIsAuthenticated(true);
        return { success: true };
      }
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        message:
          error.response?.data?.message ||
          "Giriş yapılırken bir hata oluştu.",
      };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        login,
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
