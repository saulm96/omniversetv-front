import { createContext, useState, useContext, useEffect } from "react";
import * as authService from "../services/authService";

import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import type { UserAttributes } from "../types/user";

interface AuthContextType {
  user: UserAttributes | null;
  isLoading: boolean;
  loginContext: (userData: UserAttributes) => void;
  logoutContext: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserAttributes | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkSession = async () => {
      try {
        const userData = await authService.getMyProfile();
        setUser(userData);
      } catch (error) {
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    checkSession();
  }, []);
  useEffect(() => {
    const handleAuthExpired = () => {
      setUser(null);
      navigate("/login");
    };

    window.addEventListener("auth-expired", handleAuthExpired);

    return () => {
      window.removeEventListener("auth-expired", handleAuthExpired);
    };
  }, [navigate]);

  
  const loginContext = (userData: UserAttributes) => setUser(userData);
  const logoutContext = () => {
    authService.logout();
    setUser(null);
  };

  const value = { user, isLoading, loginContext, logoutContext };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
