"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { getUser, signIn as doSignIn, signUp as doSignUp, signOut as doSignOut, type User } from "@/lib/store";

type AuthCtx = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => { ok: boolean; error?: string };
  signUp: (name: string, email: string, password: string, plan?: User["plan"]) => { ok: boolean; error?: string };
  signOut: () => void;
  refresh: () => void;
};

const Ctx = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getUser());
    setLoading(false);
  }, []);

  const refresh = () => setUser(getUser());
  const signIn = (email: string, password: string) => {
    const res = doSignIn(email, password);
    if (res.ok && res.user) setUser(res.user);
    return res;
  };
  const signUp = (name: string, email: string, password: string, plan?: User["plan"]) => {
    const res = doSignUp(name, email, password, plan);
    if (res.ok && res.user) setUser(res.user);
    return res;
  };
  const signOut = () => { doSignOut(); setUser(null); };

  return <Ctx.Provider value={{ user, loading, signIn, signUp, signOut, refresh }}>{children}</Ctx.Provider>;
}

export function useAuth() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useAuth must be used within AuthProvider");
  return v;
}
