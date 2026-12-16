"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { AdminAuthProvider } from "@/context/AdminAuthContext";
import { JobHoldersProvider } from "@/context/JobHoldersContext";
import { AcademyDataProvider } from "@/context/AcademyDataContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <AdminAuthProvider>
        <JobHoldersProvider>
          <AcademyDataProvider>{children}</AcademyDataProvider>
        </JobHoldersProvider>
      </AdminAuthProvider>
    </LanguageProvider>
  );
}
