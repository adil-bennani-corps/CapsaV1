"use client";

import {
  useState,
  useEffect,
  useCallback,
  createContext,
  useContext,
} from "react";
import { createClient } from "@/lib/supabase";
import type { User, Session } from "@supabase/supabase-js";

type AuthState =
  | "UNAUTHENTICATED"
  | "CHALLENGE"
  | "AUTHENTICATED"
  | "TOKEN_REFRESH"
  | "LOGOUT";

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  state: AuthState;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error?: string }>;
  signUp: (
    email: string,
    password: string,
    metadata?: Record<string, string>
  ) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error?: string }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}

export { AuthContext };

export function useAuthState() {
  const supabase = createClient();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [state, setState] = useState<AuthState>("UNAUTHENTICATED");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();
      if (currentSession) {
        setSession(currentSession);
        setUser(currentSession.user);
        setState("AUTHENTICATED");
      }
      setLoading(false);
    };
    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      setState(newSession ? "AUTHENTICATED" : "UNAUTHENTICATED");
    });

    return () => subscription.unsubscribe();
  }, [supabase]);

  const signIn = useCallback(
    async (email: string, password: string) => {
      setState("CHALLENGE");
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setState("UNAUTHENTICATED");
        return { error: error.message };
      }
      return {};
    },
    [supabase]
  );

  const signUp = useCallback(
    async (
      email: string,
      password: string,
      metadata?: Record<string, string>
    ) => {
      setState("CHALLENGE");
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: metadata },
      });
      if (error) {
        setState("UNAUTHENTICATED");
        return { error: error.message };
      }
      return {};
    },
    [supabase]
  );

  const signOut = useCallback(async () => {
    setState("LOGOUT");
    await supabase.auth.signOut();
    setState("UNAUTHENTICATED");
  }, [supabase]);

  const resetPassword = useCallback(
    async (email: string) => {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/reset`,
      });
      if (error) return { error: error.message };
      return {};
    },
    [supabase]
  );

  return {
    user,
    session,
    state,
    loading,
    signIn,
    signUp,
    signOut,
    resetPassword,
  } as const;
}
