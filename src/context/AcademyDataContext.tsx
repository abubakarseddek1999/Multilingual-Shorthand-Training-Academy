"use client";

import React, { createContext, useContext, useMemo, useSyncExternalStore } from "react";
import {
  CourseClassItem,
  CourseSheetItem,
  EnrollmentStatus,
  StudentEnrollment,
} from "@/types/academy";
import {
  INITIAL_CLASSES,
  INITIAL_ENROLLMENTS,
  INITIAL_SHEETS,
} from "@/data/portalData";

const ENROLLMENTS_KEY = "msta-enrollments-v1";
const ENROLLMENTS_EVENT = "msta-enrollments-change";
const CLASSES_KEY = "msta-classes-v9";
const CLASSES_EVENT = "msta-classes-change";
const SHEETS_KEY = "msta-sheets-v1";
const SHEETS_EVENT = "msta-sheets-change";
const STUDENT_SESSION_KEY = "msta-student-mobile-v1";
const STUDENT_SESSION_EVENT = "msta-student-mobile-change";

const INITIAL_ENROLLMENTS_JSON = JSON.stringify(INITIAL_ENROLLMENTS);
const INITIAL_CLASSES_JSON = JSON.stringify(INITIAL_CLASSES);
const INITIAL_SHEETS_JSON = JSON.stringify(INITIAL_SHEETS);

export function normalizeMobile(raw: string): string {
  return raw.replace(/\D/g, "");
}

const memoryStore = new Map<string, string>();
let memoryStudentSession: string | null = null;

function makeStoreHooks(key: string, eventName: string, fallback: string) {
  const subscribe = (cb: () => void) => {
    window.addEventListener("storage", cb);
    window.addEventListener(eventName, cb);
    return () => {
      window.removeEventListener("storage", cb);
      window.removeEventListener(eventName, cb);
    };
  };
  const getSnapshot = () => {
    try {
      return window.localStorage.getItem(key) ?? memoryStore.get(key) ?? fallback;
    } catch {
      return memoryStore.get(key) ?? fallback;
    }
  };
  const getServerSnapshot = () => fallback;
  return { subscribe, getSnapshot, getServerSnapshot };
}

const enrollStore = makeStoreHooks(
  ENROLLMENTS_KEY,
  ENROLLMENTS_EVENT,
  INITIAL_ENROLLMENTS_JSON
);
const classStore = makeStoreHooks(
  CLASSES_KEY,
  CLASSES_EVENT,
  INITIAL_CLASSES_JSON
);
const sheetStore = makeStoreHooks(
  SHEETS_KEY,
  SHEETS_EVENT,
  INITIAL_SHEETS_JSON
);

function subscribeStudentSession(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(STUDENT_SESSION_EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(STUDENT_SESSION_EVENT, cb);
  };
}

function getStudentSessionSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STUDENT_SESSION_KEY) ?? memoryStudentSession;
  } catch {
    return memoryStudentSession;
  }
}

function getStudentSessionServerSnapshot(): string | null {
  return null;
}

interface AcademyDataContextValue {
  enrollments: StudentEnrollment[];
  classes: CourseClassItem[];
  sheets: CourseSheetItem[];
  loggedInStudent: StudentEnrollment | null;
  submitEnrollment: (
    data: Omit<StudentEnrollment, "id" | "status" | "createdAt" | "mobile"> & {
      mobile: string;
    }
  ) => StudentEnrollment;
  updateEnrollmentStatus: (id: string, status: EnrollmentStatus) => void;
  resetStudentPassword: (id: string) => void;
  deleteEnrollment: (id: string) => void;
  setFirstTimePassword: (mobile: string, password: string) => boolean;
  loginStudent: (
    mobile: string,
    password: string
  ) => { ok: boolean; error?: string };
  logoutStudent: () => void;
  toggleClassCompletion: (mobile: string, classId: string) => void;
  findEnrollmentByMobile: (mobile: string) => StudentEnrollment | undefined;
  addClass: (item: Omit<CourseClassItem, "id" | "createdAt">) => void;
  updateClass: (
    id: string,
    updates: Partial<Omit<CourseClassItem, "id" | "createdAt">>
  ) => void;
  deleteClass: (id: string) => void;
  addSheet: (item: Omit<CourseSheetItem, "id" | "createdAt">) => void;
  updateSheet: (
    id: string,
    updates: Partial<Omit<CourseSheetItem, "id" | "createdAt">>
  ) => void;
  deleteSheet: (id: string) => void;
}

const AcademyDataContext = createContext<AcademyDataContextValue | null>(null);

export function AcademyDataProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const rawEnrollments = useSyncExternalStore(
    enrollStore.subscribe,
    enrollStore.getSnapshot,
    enrollStore.getServerSnapshot
  );
  const rawClasses = useSyncExternalStore(
    classStore.subscribe,
    classStore.getSnapshot,
    classStore.getServerSnapshot
  );
  const rawSheets = useSyncExternalStore(
    sheetStore.subscribe,
    sheetStore.getSnapshot,
    sheetStore.getServerSnapshot
  );
  const sessionMobile = useSyncExternalStore(
    subscribeStudentSession,
    getStudentSessionSnapshot,
    getStudentSessionServerSnapshot
  );

  const enrollments = useMemo<StudentEnrollment[]>(() => {
    try {
      const parsed = JSON.parse(rawEnrollments);
      return Array.isArray(parsed) ? parsed : INITIAL_ENROLLMENTS;
    } catch {
      return INITIAL_ENROLLMENTS;
    }
  }, [rawEnrollments]);

  const classes = useMemo<CourseClassItem[]>(() => {
    try {
      const parsed = JSON.parse(rawClasses);
      return Array.isArray(parsed) ? parsed : INITIAL_CLASSES;
    } catch {
      return INITIAL_CLASSES;
    }
  }, [rawClasses]);

  const sheets = useMemo<CourseSheetItem[]>(() => {
    try {
      const parsed = JSON.parse(rawSheets);
      return Array.isArray(parsed) ? parsed : INITIAL_SHEETS;
    } catch {
      return INITIAL_SHEETS;
    }
  }, [rawSheets]);

  const safeSet = (key: string, value: string, eventName: string) => {
    memoryStore.set(key, value);
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota / restriction errors.
    }
    window.dispatchEvent(new Event(eventName));
  };

  const persistEnrollments = (next: StudentEnrollment[]) => {
    safeSet(ENROLLMENTS_KEY, JSON.stringify(next), ENROLLMENTS_EVENT);
  };

  const persistClasses = (next: CourseClassItem[]) => {
    safeSet(CLASSES_KEY, JSON.stringify(next), CLASSES_EVENT);
  };

  const persistSheets = (next: CourseSheetItem[]) => {
    safeSet(SHEETS_KEY, JSON.stringify(next), SHEETS_EVENT);
  };

  const setStudentSession = (mobile: string | null) => {
    memoryStudentSession = mobile;
    if (typeof window === "undefined") return;
    try {
      if (mobile) {
        window.localStorage.setItem(STUDENT_SESSION_KEY, mobile);
      } else {
        window.localStorage.removeItem(STUDENT_SESSION_KEY);
      }
    } catch {
      // Ignore storage restriction errors.
    }
    window.dispatchEvent(new Event(STUDENT_SESSION_EVENT));
  };

  const findEnrollmentByMobile = (mobile: string) => {
    const clean = normalizeMobile(mobile);
    return enrollments.find((e) => normalizeMobile(e.mobile) === clean);
  };

  const loggedInStudent = useMemo(() => {
    if (!sessionMobile) return null;
    const match = enrollments.find(
      (e) =>
        normalizeMobile(e.mobile) === normalizeMobile(sessionMobile) &&
        e.status === "approved" &&
        Boolean(e.password)
    );
    return match ?? null;
  }, [enrollments, sessionMobile]);

  const submitEnrollment: AcademyDataContextValue["submitEnrollment"] = (
    data
  ) => {
    const cleanMobile = normalizeMobile(data.mobile);
    const existing = enrollments.find(
      (e) => normalizeMobile(e.mobile) === cleanMobile
    );
    const today = new Date().toISOString().slice(0, 10);

    if (existing) {
      const updated: StudentEnrollment = {
        ...existing,
        ...data,
        mobile: cleanMobile,
        status: "pending",
        createdAt: today,
      };
      persistEnrollments(
        enrollments.map((e) => (e.id === existing.id ? updated : e))
      );
      return updated;
    }

    const created: StudentEnrollment = {
      ...data,
      id: `enr-${Date.now()}`,
      mobile: cleanMobile,
      status: "pending",
      createdAt: today,
    };
    persistEnrollments([created, ...enrollments]);
    return created;
  };

  const updateEnrollmentStatus = (id: string, status: EnrollmentStatus) => {
    const today = new Date().toISOString().slice(0, 10);
    persistEnrollments(
      enrollments.map((e) =>
        e.id === id
          ? {
              ...e,
              status,
              approvedAt: status === "approved" ? today : e.approvedAt,
            }
          : e
      )
    );
  };

  const resetStudentPassword = (id: string) => {
    persistEnrollments(
      enrollments.map((e) => {
        if (e.id !== id) return e;
        const rest = { ...e };
        delete rest.password;
        return rest;
      })
    );
  };

  const deleteEnrollment = (id: string) => {
    persistEnrollments(enrollments.filter((e) => e.id !== id));
  };

  const setFirstTimePassword = (mobile: string, password: string) => {
    const clean = normalizeMobile(mobile);
    const target = enrollments.find(
      (e) => normalizeMobile(e.mobile) === clean && e.status === "approved"
    );
    if (!target) return false;
    persistEnrollments(
      enrollments.map((e) =>
        e.id === target.id ? { ...e, password } : e
      )
    );
    setStudentSession(clean);
    return true;
  };

  const loginStudent = (mobile: string, password: string) => {
    const clean = normalizeMobile(mobile);
    const target = enrollments.find(
      (e) => normalizeMobile(e.mobile) === clean
    );
    if (!target) {
      return { ok: false, error: "Mobile number not found in enrollments." };
    }
    if (target.status !== "approved") {
      return { ok: false, error: "Your enrollment is not approved yet." };
    }
    if (!target.password) {
      return { ok: false, error: "Please set your password first." };
    }
    if (target.password !== password) {
      return { ok: false, error: "Incorrect password." };
    }
    setStudentSession(clean);
    return { ok: true };
  };

  const logoutStudent = () => setStudentSession(null);

  const toggleClassCompletion = (mobile: string, classId: string) => {
    const clean = normalizeMobile(mobile);
    if (!clean || !classId) return;
    persistEnrollments(
      enrollments.map((e) => {
        if (normalizeMobile(e.mobile) !== clean) return e;
        const current = Array.isArray(e.completedClassIds)
          ? e.completedClassIds
          : [];
        const exists = current.includes(classId);
        const nextIds = exists
          ? current.filter((id) => id !== classId)
          : Array.from(new Set([...current, classId]));
        return { ...e, completedClassIds: nextIds };
      })
    );
  };

  const addClass: AcademyDataContextValue["addClass"] = (item) => {
    const created: CourseClassItem = {
      ...item,
      id: `cls-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    persistClasses([created, ...classes]);
  };

  const updateClass: AcademyDataContextValue["updateClass"] = (id, updates) => {
    persistClasses(
      classes.map((c) => (c.id === id ? { ...c, ...updates } : c))
    );
  };

  const deleteClass = (id: string) => {
    persistClasses(classes.filter((c) => c.id !== id));
  };

  const addSheet: AcademyDataContextValue["addSheet"] = (item) => {
    const created: CourseSheetItem = {
      ...item,
      id: `sht-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    persistSheets([created, ...sheets]);
  };

  const updateSheet: AcademyDataContextValue["updateSheet"] = (id, updates) => {
    persistSheets(
      sheets.map((s) => (s.id === id ? { ...s, ...updates } : s))
    );
  };

  const deleteSheet = (id: string) => {
    persistSheets(sheets.filter((s) => s.id !== id));
  };

  return (
    <AcademyDataContext.Provider
      value={{
        enrollments,
        classes,
        sheets,
        loggedInStudent,
        submitEnrollment,
        updateEnrollmentStatus,
        resetStudentPassword,
        deleteEnrollment,
        setFirstTimePassword,
        loginStudent,
        logoutStudent,
        toggleClassCompletion,
        findEnrollmentByMobile,
        addClass,
        updateClass,
        deleteClass,
        addSheet,
        updateSheet,
        deleteSheet,
      }}
    >
      {children}
    </AcademyDataContext.Provider>
  );
}

export function useAcademyData() {
  const ctx = useContext(AcademyDataContext);
  if (!ctx) {
    throw new Error("useAcademyData must be used within an AcademyDataProvider");
  }
  return ctx;
}
