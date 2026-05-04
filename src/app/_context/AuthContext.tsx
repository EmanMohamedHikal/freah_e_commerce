"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

type AuthContextType = {
  isLoggedIn: boolean;
  setLoggedIn: (value: boolean) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({
  children,
  initialLoggedIn,
}: {
  children: ReactNode;
  initialLoggedIn: boolean;
}) {
  const [isLoggedIn, setLoggedIn] = useState(initialLoggedIn);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setLoggedIn }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth لازم يتحط جوه AuthProvider");
  return ctx;
}
