"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import { JobHolder } from "@/types/academy";
import { INITIAL_JOB_HOLDERS } from "@/data/jobHolders";

const STORAGE_KEY = "msta-job-holders-v2";
const STORAGE_EVENT = "msta-job-holders-v2-change";
const INITIAL_SERIALIZED = JSON.stringify(INITIAL_JOB_HOLDERS);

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
    return window.localStorage.getItem(STORAGE_KEY) ?? INITIAL_SERIALIZED;
  } catch {
    return INITIAL_SERIALIZED;
  }
}

function getHoldersServerSnapshot(): string {
  return INITIAL_SERIALIZED;
}

interface JobHoldersContextValue {
  jobHolders: JobHolder[];
  addJobHolder: (holder: Omit<JobHolder, "id">) => JobHolder;
  updateJobHolder: (id: string, updates: Partial<Omit<JobHolder, "id">>) => void;
  deleteJobHolder: (id: string) => void;
  resetJobHolders: () => void;
}

const JobHoldersContext = createContext<JobHoldersContextValue | null>(null);

export function JobHoldersProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawHolders = useSyncExternalStore(
    subscribeHolders,
    getHoldersRawSnapshot,
    getHoldersServerSnapshot
  );

  const jobHolders = useMemo<JobHolder[]>(() => {
    try {
      const parsed = JSON.parse(rawHolders);
      return Array.isArray(parsed) ? parsed : INITIAL_JOB_HOLDERS;
    } catch {
      return INITIAL_JOB_HOLDERS;
    }
  }, [rawHolders]);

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
      id: `jh-${Date.now()}`,
    };
    persist([created, ...jobHolders]);
    return created;
  };

  const updateJobHolder = (
    id: string,
    updates: Partial<Omit<JobHolder, "id">>
  ) => {
    persist(
      jobHolders.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      )
    );
  };

  const deleteJobHolder = (id: string) => {
    persist(jobHolders.filter((item) => item.id !== id));
  };

  const resetJobHolders = () => {
    persist(INITIAL_JOB_HOLDERS);
  };

  return (
    <JobHoldersContext.Provider
      value={{
        jobHolders,
        addJobHolder,
        updateJobHolder,
        deleteJobHolder,
        resetJobHolders,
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
