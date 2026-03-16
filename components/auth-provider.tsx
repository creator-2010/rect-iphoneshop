"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export interface User {
  id: string
  name: string
  email: string
  role: "user" | "admin"
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | null>(null)

// Mock users for demo
const MOCK_USERS: (User & { password: string })[] = [
  { id: "1", name: "Alex Johnson", email: "admin@technova.com", password: "admin123", role: "admin" },
  { id: "2", name: "Jane Smith", email: "user@technova.com", password: "user123", role: "user" },
]

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = sessionStorage.getItem("technova_user")
    if (stored) {
      try {
        setUser(JSON.parse(stored))
      } catch {}
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600))
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password)
    if (found) {
      const { password: _, ...userData } = found
      setUser(userData)
      sessionStorage.setItem("technova_user", JSON.stringify(userData))
      return true
    }
    return false
  }

  const register = async (name: string, email: string, _password: string): Promise<boolean> => {
    await new Promise((r) => setTimeout(r, 600))
    const newUser: User = { id: Date.now().toString(), name, email, role: "user" }
    setUser(newUser)
    sessionStorage.setItem("technova_user", JSON.stringify(newUser))
    return true
  }

  const logout = () => {
    setUser(null)
    sessionStorage.removeItem("technova_user")
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error("useAuth must be used within AuthProvider")
  return ctx
}
