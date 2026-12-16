"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import type { CustomerProfile, SavedAddress } from "@/types/auth";
import type { OrderRecord } from "@/types/checkout";

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthContextValue {
  user: CustomerProfile | null;
  addresses: SavedAddress[];
  orders: OrderRecord[];
  isLoading: boolean;
  refreshSession: () => Promise<void>;
  signInWithGoogle: () => Promise<AuthResult>;
  loginWithEmail: (email: string, password: string) => Promise<AuthResult>;
  registerWithEmail: (input: {
    name: string;
    email: string;
    password: string;
    phone?: string;
  }) => Promise<AuthResult>;
  logout: () => Promise<void>;
  updateProfile: (input: {
    name: string;
    email: string;
    phone?: string;
    dateOfBirth?: string;
    gender?: "female" | "male" | "prefer_not_to_say";
    defaultGiftSignOff?: string;
    newsletterOptIn?: boolean;
  }) => Promise<AuthResult>;
  addAddress: (input: Omit<SavedAddress, "id" | "userId">) => Promise<AuthResult>;
  updateAddress: (
    id: string,
    input: Partial<Omit<SavedAddress, "id" | "userId">>
  ) => Promise<AuthResult>;
  deleteAddress: (id: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<CustomerProfile | null>(null);
  const [addresses, setAddresses] = useState<SavedAddress[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refreshSession = useCallback(async () => {
    try {
      const res = await fetch("/api/auth/session", { cache: "no-store" });
      if (!res.ok) return;
      const json = await res.json();
      if (json?.data) {
        setUser(json.data.user ?? null);
        setAddresses(json.data.addresses ?? []);
        setOrders(json.data.orders ?? []);
      }
    } catch {
      // Keep anonymous state if session check fails on restricted/offline browsers
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshSession();
  }, [refreshSession]);

  const signInWithGoogle = useCallback(async (): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/google", { method: "POST" });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json?.error?.message ?? "Google sign-in failed." };
      }
      setUser(json.data.user ?? null);
      setAddresses(json.data.addresses ?? []);
      setOrders(json.data.orders ?? []);
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error during Google sign-in." };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string): Promise<AuthResult> => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json?.error?.message ?? "Sign in failed." };
      }
      setUser(json.data.user ?? null);
      setAddresses(json.data.addresses ?? []);
      setOrders(json.data.orders ?? []);
      return { ok: true };
    } catch {
      return { ok: false, error: "Network error during sign in." };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const registerWithEmail = useCallback(
    async (input: {
      name: string;
      email: string;
      password: string;
      phone?: string;
    }): Promise<AuthResult> => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(input),
        });
        const json = await res.json();
        if (!res.ok) {
          return { ok: false, error: json?.error?.message ?? "Registration failed." };
        }
        setUser(json.data.user ?? null);
        setAddresses(json.data.addresses ?? []);
        setOrders(json.data.orders ?? []);
        return { ok: true };
      } catch {
        return { ok: false, error: "Network error during registration." };
      } finally {
        setIsLoading(false);
      }
    },
    []
  );

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      setAddresses([]);
      setOrders([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateProfile = useCallback(
    async (input: {
      name: string;
      email: string;
      phone?: string;
      dateOfBirth?: string;
      gender?: "female" | "male" | "prefer_not_to_say";
      defaultGiftSignOff?: string;
      newsletterOptIn?: boolean;
    }): Promise<AuthResult> => {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json?.error?.message ?? "Unable to update profile." };
      }
      setUser(json.data.user ?? null);
      return { ok: true };
    },
    []
  );

  const addAddress = useCallback(
    async (input: Omit<SavedAddress, "id" | "userId">): Promise<AuthResult> => {
      const res = await fetch("/api/auth/addresses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json?.error?.message ?? "Unable to save address." };
      }
      setAddresses(json.data.addresses ?? []);
      return { ok: true };
    },
    []
  );

  const updateAddress = useCallback(
    async (
      id: string,
      input: Partial<Omit<SavedAddress, "id" | "userId">>
    ): Promise<AuthResult> => {
      const res = await fetch(`/api/auth/addresses/${encodeURIComponent(id)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const json = await res.json();
      if (!res.ok) {
        return { ok: false, error: json?.error?.message ?? "Unable to update address." };
      }
      setAddresses(json.data.addresses ?? []);
      return { ok: true };
    },
    []
  );

  const deleteAddress = useCallback(async (id: string) => {
    const res = await fetch(`/api/auth/addresses/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const json = await res.json();
      setAddresses(json.data.addresses ?? []);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        addresses,
        orders,
        isLoading,
        refreshSession,
        signInWithGoogle,
        loginWithEmail,
        registerWithEmail,
        logout,
        updateProfile,
        addAddress,
        updateAddress,
        deleteAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
