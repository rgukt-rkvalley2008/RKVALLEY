"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { verifyUserLogin } from "../app/actions/auth";

export type UserRole = "admin" | "faculty" | null;

interface AuthUser {
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  loading: boolean;
  login: (email: string, password?: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  loading: true,
  login: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const initAuth = async () => {
      const storedEmail = localStorage.getItem("rgukt_admin_email");
      if (storedEmail) {
        try {
          const result = await verifyUserLogin(storedEmail);
          if (result.success) {
            setUser({ email: storedEmail });
            setRole((result.role?.toLowerCase() as UserRole) || "faculty");
          } else {
            localStorage.removeItem("rgukt_admin_email");
          }
        } catch (error) {
          console.error("Error fetching user role:", error);
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email: string, password?: string) => {
    const result = await verifyUserLogin(email, password);
    
    if (result.success) {
      localStorage.setItem("rgukt_admin_email", email.trim().toLowerCase());
      setUser({ email: email.trim().toLowerCase() });
      setRole((result.role?.toLowerCase() as UserRole) || "faculty");
    } else {
      throw new Error(result.error);
    }
  };

  const logout = () => {
    localStorage.removeItem("rgukt_admin_email");
    setUser(null);
    setRole(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, role, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
