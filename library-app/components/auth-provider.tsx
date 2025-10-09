"use client";

import type React from "react";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { headers } from "next/headers";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role?: "user" | "admin";
};

type AuthContextType = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  signUp: (name: string, age: number, email: string, password:string )=>void;
  login: ( email: string, password: string,role?: "user" | "admin") => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const STORAGE_KEY = "libraryhub_user";

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  

const signUp = async (name:string, age:number, email: string, password: string) => {
    try {
      // Make the API call
      const response = await fetch("http://localhost:5000/api/createUser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({name,age, email, password }),
      });
      if (response.status == 200) {
        const data = await response.json();
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userName", data.user.name);
        const nextUser: AuthUser = {
          id: data.user.id,
          name: data.user.name.trim(),
          email: data.user.email.trim(),

        };
        setUser(nextUser);
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      alert("Something went wrong, please try again.");
    }
  };
  const login = async (email: string, password: string) => {
    try {
      // Make the API call
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });
      if (response.status == 200) {
        const data = await response.json();
        console.log(data)
        localStorage.setItem("authToken", data.token);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("userName", data.user.name);

        const nextUser: AuthUser = {
          id: data.user.id,
          name: data.user.name.trim(),
          email: data.user.email.trim(),
        };
        setUser(nextUser);
      } else {
        alert("Invalid credentials");
      }
    } catch (error) {
      alert("Something went wrong, please try again.");
    }
  };
  const logout = () => {
    setUser(null);
    localStorage.removeItem("authToken");
    localStorage.removeItem("userId");
    localStorage.removeItem("userName");

  };

  const value = useMemo(() => ({ user, setUser, signUp, login, logout }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const isClient = typeof window !== "undefined";

  useEffect(() => {
    if (isClient && !localStorage.getItem("authToken") && pathname !== "/login") {
      router.replace("/login");
    }
  }, [pathname, router, isClient]);

  if (isClient && !localStorage.getItem("authToken") && pathname !== "/login") {
    return null;
  }

  return <>{children}</>;
}
