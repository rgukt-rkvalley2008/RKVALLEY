"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  verifyUserLogin,
  getCurrentSession,
  logoutSession,
} from "../app/actions/auth";

export type UserRole = "admin" | "faculty" | null;

interface AuthUser {
  email: string;
}

interface AuthContextType {
  user: AuthUser | null;
  role: UserRole;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  loading: true,
  login: async () => {},
  logout: async () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const initAuth = async () => {
      try {
        const session = await getCurrentSession();
        if (session) {
          setUser({ email: session.email });
          setRole(session.role);
        } else {
          setUser(null);
          setRole(null);
        }
      } catch (error) {
        console.error("Error verifying session:", error);
        setUser(null);
        setRole(null);
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (email: string, password: string) => {
    const result = await verifyUserLogin(email, password);

    if (result.success && result.role) {
      const normalizedEmail = email.trim().toLowerCase();
      setUser({ email: normalizedEmail });
      setRole(result.role as UserRole);
    } else {
      throw new Error(result.error || "Invalid credentials.");
    }
  };

  const logout = async () => {
    await logoutSession();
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
