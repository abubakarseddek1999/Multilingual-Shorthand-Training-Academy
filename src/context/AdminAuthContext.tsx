"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export const DEFAULT_ADMIN_EMAIL = "admin@shorthandacademy.com";
export const DEFAULT_ADMIN_PASSWORD = "Admin@2027";

const AUTH_KEY = "msta-admin-auth-v1";
const AUTH_EVENT = "msta-admin-auth-change";

function subscribeAuth(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(AUTH_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(AUTH_EVENT, callback);
  };
}

function getAuthSnapshot(): string | null {
  try {
    return window.localStorage.getItem(AUTH_KEY);
  } catch {
    return null;
  }
}

function getAuthServerSnapshot(): string | null {
  return null;
}

interface AdminAuthContextValue {
  isAdmin: boolean;
  adminEmail: string | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: React.ReactNode }) {
  const stored = useSyncExternalStore(
    subscribeAuth,
    getAuthSnapshot,
    getAuthServerSnapshot
  );

  const isAdmin = stored === DEFAULT_ADMIN_EMAIL;

  const login = (email: string, password: string) => {
    const normalized = email.trim().toLowerCase();
    if (
      normalized === DEFAULT_ADMIN_EMAIL &&
      password === DEFAULT_ADMIN_PASSWORD
    ) {
      if (typeof window !== "undefined") {
        window.localStorage.setItem(AUTH_KEY, DEFAULT_ADMIN_EMAIL);
        window.dispatchEvent(new Event(AUTH_EVENT));
      }
      return { ok: true };
    }
    return {
      ok: false,
      error: "Invalid admin email or password.",
    };
  };

  const logout = () => {
    if (typeof window === "undefined") return;
    window.localStorage.removeItem(AUTH_KEY);
    window.dispatchEvent(new Event(AUTH_EVENT));
  };

  return (
    <AdminAuthContext.Provider
      value={{
        isAdmin,
        adminEmail: isAdmin ? stored : null,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  }
  return ctx;
}
