import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type UserRole = "admin" | "student";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string, role: UserRole) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@scholartrack.com",
    password: "admin123",
    user: { id: "admin-1", name: "Admin User", email: "admin@scholartrack.com", role: "admin" },
  },
  {
    email: "student@scholartrack.com",
    password: "student123",
    user: { id: "student-1", name: "Jane Smith", email: "student@scholartrack.com", role: "student" },
  },
];

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem("scholartrack_user");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("scholartrack_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("scholartrack_user");
    }
  }, [user]);

  const login = (email: string, password: string): boolean => {
    const found = DEMO_USERS.find((u) => u.email === email && u.password === password);
    if (found) {
      setUser(found.user);
      return true;
    }
    // Check registered users
    const registered = JSON.parse(localStorage.getItem("scholartrack_registered") || "[]");
    const reg = registered.find((u: any) => u.email === email && u.password === password);
    if (reg) {
      setUser(reg.user);
      return true;
    }
    return false;
  };

  const register = (name: string, email: string, password: string, role: UserRole): boolean => {
    const registered = JSON.parse(localStorage.getItem("scholartrack_registered") || "[]");
    if (registered.some((u: any) => u.email === email) || DEMO_USERS.some((u) => u.email === email)) {
      return false;
    }
    const newUser: User = {
      id: `user-${Date.now()}`,
      name,
      email,
      role,
    };
    registered.push({ email, password, user: newUser });
    localStorage.setItem("scholartrack_registered", JSON.stringify(registered));
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
