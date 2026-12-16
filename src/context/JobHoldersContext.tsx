"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { JobHolder } from "@/types/academy";
import { INITIAL_JOB_HOLDERS } from "@/data/jobHolders";

const STORAGE_KEY = "msta-custom-job-holders-v1";
const STORAGE_EVENT = "msta-custom-job-holders-change";
const EMPTY_STRING = "[]";

function subscribeHolders(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getHoldersRawSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_STRING;
  } catch {
    return EMPTY_STRING;
  }
}

function getHoldersServerSnapshot(): string {
  return EMPTY_STRING;
}

interface JobHoldersContextValue {
  jobHolders: JobHolder[];
  addJobHolder: (holder: Omit<JobHolder, "id">) => JobHolder;
  removeJobHolder: (id: string) => void;
  isCustomHolder: (id: string) => boolean;
}

const JobHoldersContext = createContext<JobHoldersContextValue | null>(null);

export function JobHoldersProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawCustom = useSyncExternalStore(
    subscribeHolders,
    getHoldersRawSnapshot,
    getHoldersServerSnapshot
  );

  const customHolders = useMemo<JobHolder[]>(() => {
    try {
      const parsed = JSON.parse(rawCustom);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [rawCustom]);

  const persist = (next: JobHolder[]) => {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage quota issues
    }
  };

  const addJobHolder = (holder: Omit<JobHolder, "id">): JobHolder => {
    const created: JobHolder = {
      ...holder,
      id: `custom-${Date.now()}`,
    };
    persist([created, ...customHolders]);
    return created;
  };

  const removeJobHolder = (id: string) => {
    persist(customHolders.filter((item) => item.id !== id));
  };

  const isCustomHolder = (id: string) => id.startsWith("custom-");

  return (
    <JobHoldersContext.Provider
      value={{
        jobHolders: [...customHolders, ...INITIAL_JOB_HOLDERS],
        addJobHolder,
        removeJobHolder,
        isCustomHolder,
      }}
    >
      {children}
    </JobHoldersContext.Provider>
  );
}

export function useJobHolders() {
  const ctx = useContext(JobHoldersContext);
  if (!ctx) {
    throw new Error("useJobHolders must be used within a JobHoldersProvider");
  }
  return ctx;
}
