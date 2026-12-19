"use client";

import React, { createContext, useContext, useSyncExternalStore } from "react";

export const DEFAULT_ADMIN_EMAIL = "admin@shorthandacademy.com";
export const DEFAULT_ADMIN_PASSWORD = "Admin@2027";

const AUTH_KEY = "msta-admin-auth-v1";
const AUTH_EVENT = "msta-admin-auth-change";
let memoryAuth: string | null = null;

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
    return window.localStorage.getItem(AUTH_KEY) ?? memoryAuth;
  } catch {
    return memoryAuth;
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
      memoryAuth = DEFAULT_ADMIN_EMAIL;
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(AUTH_KEY, DEFAULT_ADMIN_EMAIL);
        } catch {
          // Storage blocked (e.g., restricted iframe or private mode); in-memory session remains active.
        }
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
    memoryAuth = null;
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(AUTH_KEY);
    } catch {
      // Ignore restricted storage errors.
    }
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
