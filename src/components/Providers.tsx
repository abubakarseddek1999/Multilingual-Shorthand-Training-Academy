"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { JobHoldersProvider } from "@/context/JobHoldersContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AdminAuthProvider>
        <JobHoldersProvider>{children}</JobHoldersProvider>
      </AdminAuthProvider>
    </LanguageProvider>
  );
}
