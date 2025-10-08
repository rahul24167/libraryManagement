"use client"

import type React from "react"

import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { useRouter, usePathname } from "next/navigation"

export type AuthUser = {
  id: string
  name: string
  email: string
  role?: "user" | "admin"
}

type AuthContextType = {
  user: AuthUser | null
  login: (name: string, email: string, role?: "user" | "admin") => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const STORAGE_KEY = "libraryhub_user"

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) setUser(JSON.parse(raw))
    } catch {}
  }, [])

  const login = (name: string, email: string, role: "user" | "admin" = "user") => {
    const nextUser: AuthUser = {
      id: `user-${email || Date.now()}`,
      name: name.trim() || (role === "admin" ? "Admin" : "User"),
      email: email.trim() || (role === "admin" ? "admin@example.com" : "unknown@example.com"),
      role,
    }
    setUser(nextUser)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(STORAGE_KEY)
  }

  const value = useMemo(() => ({ user, login, logout }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (!user && pathname !== "/login") {
      router.replace("/login")
    }
  }, [user, pathname, router])

  if (!user && pathname !== "/login") {
    return null
  }
  return <>{children}</>
}
