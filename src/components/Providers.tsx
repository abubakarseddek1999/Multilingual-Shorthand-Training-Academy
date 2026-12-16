"use client";

import React from "react";
import { LanguageProvider } from "@/context/LanguageContext";
import { JobHoldersProvider } from "@/context/JobHoldersContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <JobHoldersProvider>{children}</JobHoldersProvider>
    </LanguageProvider>
  );
}
