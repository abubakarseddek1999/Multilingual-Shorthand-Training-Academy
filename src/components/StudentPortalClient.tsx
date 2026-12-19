"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  KeyRound,
  Lock,
  LogOut,
  Phone,
  PlayCircle,
  Search,
  ShieldCheck,
  Video,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import {
  normalizeMobile,
  useAcademyData,
} from "@/context/AcademyDataContext";
import { BATCH_2027_INFO } from "@/data/batch2027";
import { COURSES } from "@/data/courses";
import { ClassVideoPlayer } from "@/components/ClassVideoPlayer";
import { resolveClassVideo } from "@/lib/videoEmbed";
import { ClassStatus, SheetCategory } from "@/types/academy";

function isSafeHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isSafeImageSrc(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)) {
    return trimmed;
  }
  return isSafeHttpUrl(trimmed) ? trimmed : null;
}

export function StudentPortalClient() {
  const searchParams = useSearchParams();
  const initialMobile = searchParams.get("mobile") ?? "";
  return <StudentPortalInner key={initialMobile} initialMobile={initialMobile} />;
}

function StudentPortalInner({ initialMobile }: { initialMobile: string }) {
  const { lang } = useLanguage();
  const {
    loggedInStudent,
    findEnrollmentByMobile,
    setFirstTimePassword,
    loginStudent,
    logoutStudent,
    toggleClassCompletion,
    classes,
    sheets,
  } = useAcademyData();

  const [mobileInput, setMobileInput] = useState(initialMobile);
  const [checkedMobile, setCheckedMobile] = useState<string>(
    initialMobile ? normalizeMobile(initialMobile) : ""
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<"classes" | "sheets" | "info">(
    "classes"
  );
  const [selectedCourse, setSelectedCourse] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<"ALL" | ClassStatus>("ALL");
  const [classSearch, setClassSearch] = useState("");
  const [sheetFilter, setSheetFilter] = useState<"ALL" | SheetCategory>("ALL");
  const [playingClassId, setPlayingClassId] = useState<string | null>(null);
  const [playerDismissed, setPlayerDismissed] = useState(false);
  const [autoPlayVideo, setAutoPlayVideo] = useState(false);
  const playerSectionRef = useRef<HTMLDivElement | null>(null);

  const matchedEnrollment = useMemo(() => {
    if (!checkedMobile) return undefined;
    return findEnrollmentByMobile(checkedMobile);
  }, [checkedMobile, findEnrollmentByMobile]);

  const classStats = useMemo(() => {
    return classes.reduce(
      (acc, cls) => {
        acc.total += 1;
        if (cls.status === "Live") acc.live += 1;
        else if (cls.status === "Upcoming") acc.upcoming += 1;
        else if (cls.status === "Recorded") acc.recorded += 1;
        return acc;
      },
      { total: 0, live: 0, upcoming: 0, recorded: 0 }
    );
  }, [classes]);

  const completedClassSet = useMemo(() => {
    const validIds = new Set(classes.map((c) => c.id));
    const saved = loggedInStudent?.completedClassIds ?? [];
    return new Set(saved.filter((id) => validIds.has(id)));
  }, [classes, loggedInStudent]);

  const completedCount = completedClassSet.size;
  const progressPercent =
    classes.length > 0
      ? Math.round((completedCount / classes.length) * 100)
      : 0;

  const courseCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const cls of classes) {
      if (cls.courseId) {
        counts.set(cls.courseId, (counts.get(cls.courseId) ?? 0) + 1);
      }
    }
    return counts;
  }, [classes]);

  const getCourseLabel = (courseId?: string) => {
    if (!courseId) return null;
    const match = COURSES.find((c) => c.id === courseId);
    if (!match) return null;
    return lang === "bn" ? match.badgeBn : match.badge;
  };

  const filteredClasses = useMemo(() => {
    const q = classSearch.trim().toLowerCase();
    return classes.filter((cls) => {
      if (selectedCourse !== "ALL" && cls.courseId !== selectedCourse) {
        return false;
      }
      if (statusFilter !== "ALL" && cls.status !== statusFilter) {
        return false;
      }
      if (!q) return true;
      return (
        cls.title.toLowerCase().includes(q) ||
        cls.topic.toLowerCase().includes(q) ||
        cls.batch.toLowerCase().includes(q) ||
        cls.schedule.toLowerCase().includes(q)
      );
    });
  }, [classes, selectedCourse, statusFilter, classSearch]);

  const resetClassFilters = () => {
    setSelectedCourse("ALL");
    setStatusFilter("ALL");
    setClassSearch("");
  };

  const playableClasses = useMemo(() => {
    return filteredClasses.filter((cls) => {
      const info = resolveClassVideo(cls.recordedLink);
      return Boolean(info && info.provider !== "Facebook");
    });
  }, [filteredClasses]);

  const activePlayingClass = useMemo(() => {
    if (playingClassId) {
      return classes.find((cls) => cls.id === playingClassId) ?? null;
    }
    if (!playerDismissed && playableClasses.length > 0) {
      return playableClasses[0];
    }
    return null;
  }, [classes, playingClassId, playerDismissed, playableClasses]);

  const playingIndex = useMemo(() => {
    if (!activePlayingClass) return -1;
    const idx = playableClasses.findIndex((c) => c.id === activePlayingClass.id);
    return idx >= 0 ? idx : 0;
  }, [activePlayingClass, playableClasses]);

  const handlePlayClass = (classId: string) => {
    setPlayerDismissed(false);
    setAutoPlayVideo(true);
    setPlayingClassId(classId);
    setTimeout(() => {
      playerSectionRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 50);
  };

  const filteredSheets = useMemo(() => {
    if (sheetFilter === "ALL") return sheets;
    return sheets.filter((s) => s.category === sheetFilter);
  }, [sheets, sheetFilter]);

  const handleCheckMobile = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = normalizeMobile(mobileInput);
    if (!clean) return;
    setCheckedMobile(clean);
    setPassword("");
    setConfirmPassword("");
    setAuthError(null);
  };

  const handleFirstTimeSetup = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.length < 4) {
      setAuthError(
        lang === "bn"
          ? "পাসওয়ার্ড কমপক্ষে ৪ অক্ষরের হতে হবে।"
          : "Password must be at least 4 characters."
      );
      return;
    }
    if (password !== confirmPassword) {
      setAuthError(
        lang === "bn"
          ? "দুটি পাসওয়ার্ড মেলেনি।"
          : "Passwords do not match."
      );
      return;
    }
    const ok = setFirstTimePassword(checkedMobile, password);
    if (!ok) {
      setAuthError(
        lang === "bn"
          ? "পাসওয়ার্ড সেট করা যায়নি।"
          : "Could not set password."
      );
    } else {
      setActiveTab("classes");
      resetClassFilters();
      setPlayingClassId(null);
      setAuthError(null);
    }
  };

  const handlePasswordLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = loginStudent(checkedMobile, password);
    if (!res.ok) {
      setAuthError(
        lang === "bn"
          ? "পাসওয়ার্ড সঠিক নয়।"
          : res.error || "Incorrect password."
      );
    } else {
      setActiveTab("classes");
      resetClassFilters();
      setPlayingClassId(null);
      setAuthError(null);
    }
  };

  // LOCKED VIEW: Mobile login + First-time password setup
  if (!loggedInStudent) {
    return (
      <div className="min-h-screen bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-md px-4">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
            <div className="border-b border-slate-200 bg-gradient-to-br from-blue-50 via-white to-amber-50/50 p-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-800 text-amber-300 shadow-md">
                <GraduationCap className="h-7 w-7" />
              </div>
              <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
                {lang === "bn"
                  ? "শিক্ষার্থী কোর্স পোর্টাল"
                  : "Student Course Portal"}
              </h1>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {lang === "bn"
                  ? "পেমেন্ট ও অ্যাডমিন অনুমোদনের পর আপনার মোবাইল নম্বর দিয়ে লগইন করে সকল ক্লাস ও PDF শিট দেখুন।"
                  : "Log in with your approved mobile number to access all Zoom classes, recordings, and PDF sheets."}
              </p>
            </div>

            <div className="p-6">
              {/* Step 1: Mobile number lookup */}
              {!checkedMobile && (
                <form onSubmit={handleCheckMobile} className="space-y-4">
                  <div>
                    <label
                      htmlFor="student-mobile"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      {lang === "bn"
                        ? "ভর্তিকৃত মোবাইল নম্বর"
                        : "Enrolled Mobile Number"}
                    </label>
                    <div className="relative mt-1.5">
                      <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        id="student-mobile"
                        type="tel"
                        required
                        value={mobileInput}
                        onChange={(e) => setMobileInput(e.target.value)}
                        placeholder="017XXXXXXXX"
                        className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-900"
                  >
                    {lang === "bn" ? "এগিয়ে যান" : "Continue"}
                    <ArrowRight className="h-4 w-4 text-amber-300" />
                  </button>

                  <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-slate-700">
                    <div className="font-extrabold text-blue-900">
                      {lang === "bn" ? "নতুন শিক্ষার্থী?" : "New Student?"}
                    </div>
                    <p className="mt-1">
                      {lang === "bn"
                        ? "প্রথমে পেমেন্ট করে ভর্তি ফর্ম পূরণ করুন।"
                        : "Submit your payment & enrollment form first."}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                      <Link
                        href="/enroll"
                        className="font-extrabold text-blue-800 underline"
                      >
                        {lang === "bn" ? "কোর্সে ভর্তি হোন →" : "Enroll Now →"}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileInput("01700000000")}
                        className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-blue-800 ring-1 ring-blue-200 hover:bg-blue-100"
                      >
                        Demo: 01700000000
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {/* Step 2: Checked Mobile States */}
              {checkedMobile && !matchedEnrollment && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900">
                    <div className="flex items-center gap-2 font-extrabold">
                      <XCircle className="h-4 w-4 text-rose-600" />
                      <span>
                        {lang === "bn"
                          ? "এই মোবাইল নম্বরে কোনো ভর্তি পাওয়া যায়নি।"
                          : "No enrollment found for this mobile number."}
                      </span>
                    </div>
                    <p className="mt-1 text-xs">
                      {lang === "bn"
                        ? "ক্লাস ও শিট দেখতে আগে পেমেন্ট করে ভর্তি ফর্ম জমা দিন।"
                        : "Please enroll and submit your payment info first."}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setCheckedMobile("")}
                      className="flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      {lang === "bn" ? "অন্য নম্বর দিন" : "Try Another Number"}
                    </button>
                    <Link
                      href="/enroll"
                      className="flex-1 rounded-xl bg-blue-800 px-4 py-2.5 text-center text-xs font-extrabold text-white hover:bg-blue-900"
                    >
                      {lang === "bn" ? "ভর্তি ফর্ম" : "Go to Enroll"}
                    </Link>
                  </div>
                </div>
              )}

              {checkedMobile &&
                matchedEnrollment &&
                matchedEnrollment.status === "pending" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950">
                      <div className="flex items-center gap-2 text-sm font-extrabold">
                        <Clock className="h-4 w-4 text-amber-600" />
                        <span>
                          {lang === "bn"
                            ? "অ্যাডমিন অনুমোদনের অপেক্ষায় (Pending)"
                            : "Waiting for Admin Approval (Pending)"}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed">
                        {lang === "bn"
                          ? `প্রিয় ${matchedEnrollment.fullName}, আপনার ${matchedEnrollment.paymentMethod} পেমেন্ট তথ্য জমা হয়েছে। অ্যাডমিন অনুমোদন দিলেই আপনি এই নম্বরে (${matchedEnrollment.mobile}) প্রথমবার পাসওয়ার্ড সেট করে সকল ক্লাস দেখতে পারবেন।`
                          : `Hi ${matchedEnrollment.fullName}, your ${matchedEnrollment.paymentMethod} payment is under review. Once approved by Admin, you can set your first-time password here.`}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckedMobile("")}
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      {lang === "bn" ? "অন্য নম্বর দিয়ে চেষ্টা করুন" : "Use Another Number"}
                    </button>
                  </div>
                )}

              {checkedMobile &&
                matchedEnrollment &&
                matchedEnrollment.status === "rejected" && (
                  <div className="space-y-4">
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-900">
                      <div className="flex items-center gap-2 text-sm font-extrabold">
                        <XCircle className="h-4 w-4 text-rose-600" />
                        <span>
                          {lang === "bn"
                            ? "ভর্তি আবেদন অনুমোদিত হয়নি"
                            : "Enrollment Not Approved"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs">
                        {lang === "bn"
                          ? "অনুগ্রহ করে পেমেন্ট তথ্যসহ WhatsApp (01720-489108) নম্বরে যোগাযোগ করুন।"
                          : "Please contact WhatsApp 01720-489108 with your payment receipt."}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setCheckedMobile("")}
                      className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      {lang === "bn" ? "ফিরে যান" : "Go Back"}
                    </button>
                  </div>
                )}

              {/* APPROVED & FIRST-TIME PASSWORD SETUP */}
              {checkedMobile &&
                matchedEnrollment &&
                matchedEnrollment.status === "approved" &&
                !matchedEnrollment.password && (
                  <form onSubmit={handleFirstTimeSetup} className="space-y-4">
                    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                      <div className="flex items-center gap-1.5 font-extrabold">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        <span>
                          {lang === "bn"
                            ? `অভিনন্দন ${matchedEnrollment.fullName}! আপনার ভর্তি অনুমোদিত হয়েছে।`
                            : `Welcome ${matchedEnrollment.fullName}! Your enrollment is approved.`}
                        </span>
                      </div>
                      <p className="mt-1">
                        {lang === "bn"
                          ? "প্রথমবার লগইনের জন্য নিচে আপনার নতুন পাসওয়ার্ড সেট করুন।"
                          : "Set your password below for your first-time login."}
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                        {lang === "bn" ? "নতুন পাসওয়ার্ড দিন" : "New Password"}
                      </label>
                      <div className="relative mt-1">
                        <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-blue-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                        {lang === "bn"
                          ? "পাসওয়ার্ড নিশ্চিত করুন"
                          : "Confirm Password"}
                      </label>
                      <div className="relative mt-1">
                        <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="password"
                          required
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-blue-700"
                        />
                      </div>
                    </div>

                    {authError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                        {authError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-blue-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-900"
                    >
                      {lang === "bn"
                        ? "পাসওয়ার্ড সেট করুন ও ক্লাস দেখুন"
                        : "Set Password & Enter Course"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setCheckedMobile("")}
                      className="w-full text-center text-xs font-semibold text-slate-500 hover:underline"
                    >
                      {lang === "bn" ? "নম্বর পরিবর্তন করুন" : "Change mobile number"}
                    </button>
                  </form>
                )}

              {/* APPROVED & RETURNING PASSWORD LOGIN */}
              {checkedMobile &&
                matchedEnrollment &&
                matchedEnrollment.status === "approved" &&
                Boolean(matchedEnrollment.password) && (
                  <form onSubmit={handlePasswordLogin} className="space-y-4">
                    <div className="rounded-2xl border border-blue-200 bg-blue-50 p-3.5 text-xs text-blue-950">
                      <div className="font-extrabold">
                        {matchedEnrollment.fullName} ({matchedEnrollment.mobile})
                      </div>
                      <div className="text-slate-600">
                        {matchedEnrollment.courseTitle}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                        {lang === "bn" ? "আপনার পাসওয়ার্ড" : "Your Password"}
                      </label>
                      <div className="relative mt-1">
                        <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••"
                          className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-blue-700"
                        />
                      </div>
                    </div>

                    {authError && (
                      <div className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                        {authError}
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-blue-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-900"
                    >
                      {lang === "bn" ? "লগইন করুন" : "Sign In to Course"}
                    </button>

                    <button
                      type="button"
                      onClick={() => setCheckedMobile("")}
                      className="w-full text-center text-xs font-semibold text-slate-500 hover:underline"
                    >
                      {lang === "bn" ? "অন্য নম্বর দিয়ে লগইন" : "Switch mobile number"}
                    </button>
                  </form>
                )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // AUTHENTICATED STUDENT PORTAL: Full access to all classes & PDF sheets
  const batchInfo = BATCH_2027_INFO[lang];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Compact Student Header Bar with Inline Progress */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-2.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-emerald-600"
              aria-label={lang === "bn" ? "অনুমোদিত শিক্ষার্থী" : "Verified Student"}
            />
            <h1 className="truncate text-sm font-extrabold text-slate-900 sm:text-base">
              {loggedInStudent.fullName}
            </h1>
            <span className="hidden text-xs font-medium text-slate-400 sm:inline">
              • {loggedInStudent.mobile}
            </span>
          </div>

          <div className="order-3 flex w-full items-center gap-2.5 md:order-2 md:w-auto md:min-w-[240px] md:max-w-xs md:flex-1">
            <div
              className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={
                lang === "bn" ? "কোর্স অগ্রগতি" : "Course completion progress"
              }
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-blue-700 to-emerald-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="shrink-0 text-[11px] font-bold text-slate-600">
              {completedCount}/{classes.length}
            </span>
            <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
              {progressPercent}%
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              setPlayingClassId(null);
              logoutStudent();
            }}
            className="order-2 inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 md:order-3"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
          </button>
        </div>
      </section>

      {/* Main Portal Body */}
      <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        {/* Compact Tabs + Inline Stats Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("classes")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === "classes"
                  ? "bg-blue-800 text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              <Video className="h-3.5 w-3.5" />
              {lang === "bn"
                ? `ক্লাস (${classes.length})`
                : `Classes (${classes.length})`}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("sheets")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === "sheets"
                  ? "bg-blue-800 text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              {lang === "bn"
                ? `শিট ও PDF (${sheets.length})`
                : `Sheets (${sheets.length})`}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("info")}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition sm:text-sm ${
                activeTab === "info"
                  ? "bg-blue-800 text-white shadow-sm"
                  : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              {lang === "bn" ? "কোর্স তথ্য" : "Info"}
            </button>
          </div>

          {activeTab === "classes" && (
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
              <span className="rounded-md bg-white px-2 py-1 text-blue-900 ring-1 ring-slate-200">
                {lang === "bn"
                  ? `মোট: ${classStats.total}`
                  : `Total: ${classStats.total}`}
              </span>
              {classStats.live > 0 && (
                <span className="rounded-md bg-rose-50 px-2 py-1 text-rose-700 ring-1 ring-rose-200">
                  {lang === "bn"
                    ? `লাইভ: ${classStats.live}`
                    : `Live: ${classStats.live}`}
                </span>
              )}
              {classStats.upcoming > 0 && (
                <span className="rounded-md bg-amber-50 px-2 py-1 text-amber-800 ring-1 ring-amber-200">
                  {lang === "bn"
                    ? `আসন্ন: ${classStats.upcoming}`
                    : `Upcoming: ${classStats.upcoming}`}
                </span>
              )}
              <span className="rounded-md bg-emerald-50 px-2 py-1 text-emerald-800 ring-1 ring-emerald-200">
                {lang === "bn"
                  ? `ভিডিও: ${classes.filter((c) => Boolean(resolveClassVideo(c.recordedLink))).length}`
                  : `Videos: ${classes.filter((c) => Boolean(resolveClassVideo(c.recordedLink))).length}`}
              </span>
            </div>
          )}
        </div>

        {/* TAB 1: ALL CLASSES */}
        {activeTab === "classes" && (
          <div className="mt-3 space-y-3">
            {/* Compact Scalable Search & Filter Toolbar */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-white p-2 shadow-sm">
              <div className="relative min-w-[170px] flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={classSearch}
                  onChange={(e) => setClassSearch(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "ক্লাস খুঁজুন..."
                      : "Search classes..."
                  }
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pr-3 pl-8 text-xs outline-none focus:border-blue-700 focus:bg-white sm:text-sm"
                />
              </div>

              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                aria-label={lang === "bn" ? "কোর্স ফিল্টার" : "Filter by course"}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 outline-none focus:border-blue-700 focus:bg-white"
              >
                <option value="ALL">
                  {lang === "bn"
                    ? `সকল কোর্স (${classes.length})`
                    : `All Courses (${classes.length})`}
                </option>
                {COURSES.map((course) => {
                  const count = courseCounts.get(course.id) ?? 0;
                  if (count === 0) return null;
                  return (
                    <option key={course.id} value={course.id}>
                      {lang === "bn" ? course.badgeBn : course.badge} ({count})
                    </option>
                  );
                })}
              </select>

              <select
                value={statusFilter}
                onChange={(e) =>
                  setStatusFilter(e.target.value as "ALL" | ClassStatus)
                }
                aria-label={lang === "bn" ? "স্ট্যাটাস ফিল্টার" : "Filter by status"}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 outline-none focus:border-blue-700 focus:bg-white"
              >
                <option value="ALL">
                  {lang === "bn" ? "সব স্ট্যাটাস" : "All Status"}
                </option>
                <option value="Recorded">Recorded</option>
                <option value="Live">Live</option>
                <option value="Upcoming">Upcoming</option>
              </select>

              {(classSearch ||
                selectedCourse !== "ALL" ||
                statusFilter !== "ALL") && (
                <button
                  type="button"
                  onClick={resetClassFilters}
                  className="rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-bold text-slate-600 transition hover:bg-slate-200"
                >
                  {lang === "bn" ? "রিসেট" : "Reset"}
                </button>
              )}
            </div>

            {/* Facebook Private Group Requirement Notice */}
            {classes.some((c) => resolveClassVideo(c.recordedLink)?.provider === "Facebook") && (
              <div className="flex items-start gap-3 rounded-2xl border border-blue-200 bg-blue-50/80 px-4 py-3.5 text-xs text-blue-950 shadow-sm sm:text-sm">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#1877F2]" />
                <p className="leading-relaxed">
                  <strong className="font-extrabold">
                    {lang === "bn" ? "শর্ত:" : "Note:"}
                  </strong>{" "}
                  {lang === "bn"
                    ? "ফেসবুক ক্লাস কার্ডে ক্লিক করলে সরাসরি ফেসবুকের ওই ক্লাসের পোস্টে চলে যাবে। ভিডিও দেখতে আপনাকে অবশ্যই আমাদের প্রাইভেট গ্রুপের মেম্বার হতে হবে এবং আপনার ব্রাউজার বা ফোনে ফেসবুক লগ-ইন থাকতে হবে।"
                    : "Clicking 'Watch on Facebook' opens the class post directly on Facebook. You must be a member of the Private Group and logged in to Facebook on your browser or phone."}
                </p>
              </div>
            )}

            {/* Inline Video Player Theater */}
            <div ref={playerSectionRef} className="scroll-mt-24">
              {activePlayingClass && (
                <ClassVideoPlayer
                  key={`${activePlayingClass.id}-${autoPlayVideo ? "play" : "idle"}`}
                  classItem={activePlayingClass}
                  lang={lang}
                  autoPlay={autoPlayVideo}
                  onClose={() => {
                    setPlayingClassId(null);
                    setPlayerDismissed(true);
                    setAutoPlayVideo(false);
                  }}
                  currentIndex={playingIndex}
                  totalWithVideo={Math.max(playableClasses.length, 1)}
                  onPrev={
                    playingIndex > 0
                      ? () => handlePlayClass(playableClasses[playingIndex - 1].id)
                      : undefined
                  }
                  onNext={
                    playingIndex >= 0 && playingIndex < playableClasses.length - 1
                      ? () => handlePlayClass(playableClasses[playingIndex + 1].id)
                      : undefined
                  }
                  isCompleted={completedClassSet.has(activePlayingClass.id)}
                  onToggleComplete={() =>
                    toggleClassCompletion(
                      loggedInStudent.mobile,
                      activePlayingClass.id
                    )
                  }
                />
              )}
            </div>

            {filteredClasses.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <p className="text-sm font-bold text-slate-700">
                  {lang === "bn"
                    ? "এই ফিল্টারে কোনো ক্লাস পাওয়া যায়নি।"
                    : "No classes match the selected filters."}
                </p>
                <button
                  type="button"
                  onClick={resetClassFilters}
                  className="mt-3 rounded-xl bg-blue-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
                >
                  {lang === "bn" ? "সকল ক্লাস দেখুন" : "Show All Classes"}
                </button>
              </div>
            ) : (
              <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredClasses.map((cls) => {
                  const courseBadge = getCourseLabel(cls.courseId);
                  const videoInfo = resolveClassVideo(cls.recordedLink);
                  const isFacebook = videoInfo?.provider === "Facebook";
                  const isPlaying = !isFacebook && activePlayingClass?.id === cls.id;
                  const isCompleted = completedClassSet.has(cls.id);
                  const thumbSrc = isSafeImageSrc(cls.thumbnailUrl) ?? "/banner.jpg";

                  return (
                    <div
                      key={cls.id}
                      className={`flex flex-col overflow-hidden rounded-2xl border bg-white shadow-sm transition hover:shadow-md ${
                        isPlaying
                          ? "border-blue-600 ring-2 ring-blue-500/30"
                          : "border-slate-200 hover:border-blue-300"
                      }`}
                    >
                      {/* Class Card Thumbnail */}
                      {isFacebook && videoInfo ? (
                        <a
                          href={videoInfo.originalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative aspect-video w-full overflow-hidden bg-slate-900 focus:outline-none focus:ring-2 focus:ring-[#1877F2] focus:ring-inset"
                          aria-label={`${lang === "bn" ? "ফেসবুকে দেখুন:" : "Watch on Facebook:"} ${cls.title}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={thumbSrc}
                            alt={cls.title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-slate-950/25" />
                          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full bg-[#1877F2] px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                              {lang === "bn" ? "Facebook প্রাইভেট গ্রুপ" : "Facebook Post"}
                            </span>
                          </div>
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#1877F2] text-white shadow-lg ring-4 ring-white/25 transition duration-200 group-hover:scale-110 group-hover:bg-[#166FE5]">
                              <PlayCircle className="h-8 w-8" />
                            </span>
                            <span className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-3 py-1 text-[11px] font-extrabold text-white backdrop-blur-sm">
                              Watch on Facebook
                              <ExternalLink className="h-3 w-3" />
                            </span>
                          </div>
                        </a>
                      ) : videoInfo ? (
                        <button
                          type="button"
                          onClick={() => handlePlayClass(cls.id)}
                          className="group relative aspect-video w-full overflow-hidden bg-slate-900 text-left focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-inset"
                          aria-label={`${lang === "bn" ? "ভিডিও চালান:" : "Play video:"} ${cls.title}`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={thumbSrc}
                            alt={cls.title}
                            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/25 to-transparent" />
                          <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
                            {isPlaying && (
                              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950 shadow-sm">
                                {lang === "bn" ? "চলছে" : "Playing"}
                              </span>
                            )}
                            {isCompleted && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-0.5 text-[10px] font-extrabold text-white shadow-sm">
                                <CheckCircle2 className="h-3 w-3" />
                                {lang === "bn" ? "সম্পন্ন" : "Done"}
                              </span>
                            )}
                          </div>
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-lg transition duration-200 group-hover:scale-110 group-hover:bg-amber-300">
                              <PlayCircle className="h-8 w-8" />
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={thumbSrc}
                            alt={cls.title}
                            className="h-full w-full object-cover opacity-45"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-slate-950/40" />
                          <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400/20 text-amber-300 ring-2 ring-amber-400/40">
                              <Clock className="h-6 w-6" />
                            </span>
                            <span className="mt-2 rounded-full bg-amber-400/90 px-3 py-0.5 text-[11px] font-extrabold text-slate-950">
                              {lang === "bn" ? "শীঘ্রই আসছে" : "Coming Soon"}
                            </span>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-900 ring-1 ring-blue-200">
                                {courseBadge ?? cls.batch}
                              </span>
                              {courseBadge && cls.batch !== courseBadge && (
                                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                                  {cls.batch}
                                </span>
                              )}
                            </div>
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                                cls.status === "Live"
                                  ? "bg-rose-100 text-rose-700"
                                  : cls.status === "Upcoming"
                                  ? "bg-amber-100 text-amber-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {cls.status}
                            </span>
                          </div>

                          <h3 className="mt-3 text-base font-extrabold text-slate-900">
                            {cls.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {cls.topic}
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-blue-800">
                            <Calendar className="h-3.5 w-3.5" />
                            <span>{cls.schedule}</span>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                          {isFacebook && videoInfo ? (
                            <a
                              href={videoInfo.originalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#1877F2] px-3 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#166FE5]"
                            >
                              <PlayCircle className="h-4 w-4" />
                              <span>Watch on Facebook</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ) : videoInfo ? (
                            <button
                              type="button"
                              onClick={() => handlePlayClass(cls.id)}
                              className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                                isPlaying
                                  ? "bg-amber-400 text-slate-950 hover:bg-amber-300"
                                  : "bg-blue-800 text-white hover:bg-blue-900"
                              }`}
                            >
                              <PlayCircle className="h-3.5 w-3.5" />
                              {isPlaying
                                ? lang === "bn"
                                  ? "চলছে..."
                                  : "Playing"
                                : lang === "bn"
                                ? "ভিডিও প্লে করুন"
                                : "Play Video"}
                            </button>
                          ) : null}
                          {cls.status !== "Recorded" &&
                            cls.zoomLink &&
                            isSafeHttpUrl(cls.zoomLink) && (
                              <a
                                href={cls.zoomLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                              >
                                <Video className="h-3.5 w-3.5 text-blue-700" />
                                {lang === "bn" ? "Zoom" : "Zoom"}
                              </a>
                            )}
                          {videoInfo ? (
                            <button
                              type="button"
                              onClick={() =>
                                toggleClassCompletion(loggedInStudent.mobile, cls.id)
                              }
                              aria-pressed={isCompleted}
                              className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-extrabold transition ${
                                isCompleted
                                  ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                              }`}
                              title={
                                isCompleted
                                  ? lang === "bn"
                                    ? "সম্পন্ন চিহ্ন সরান"
                                    : "Mark incomplete"
                                  : lang === "bn"
                                  ? "সম্পন্ন হিসেবে চিহ্নিত করুন"
                                  : "Mark complete"
                              }
                            >
                              {isCompleted ? (
                                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                              ) : (
                                <Circle className="h-3.5 w-3.5 text-slate-400" />
                              )}
                              <span>
                                {isCompleted
                                  ? lang === "bn"
                                    ? "সম্পন্ন"
                                    : "Done"
                                  : lang === "bn"
                                  ? "শেষ"
                                  : "Mark"}
                              </span>
                            </button>
                          ) : (
                            <span className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-bold text-amber-800">
                              <Clock className="h-3.5 w-3.5" />
                              {lang === "bn"
                                ? "ভিডিও শীঘ্রই যুক্ত হবে"
                                : "Video coming soon"}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: ALL SHEETS & PDFS */}
        {activeTab === "sheets" && (
          <div className="mt-6">
            <div className="mb-5 flex flex-wrap gap-2">
              {(
                [
                  "ALL",
                  "Dictation Sheet",
                  "PDF Book",
                  "Brief Sheet",
                  "Study Material",
                ] as const
              ).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSheetFilter(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    sheetFilter === cat
                      ? "bg-blue-800 text-white"
                      : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-100"
                  }`}
                >
                  {cat === "ALL"
                    ? lang === "bn"
                      ? "সকল শিট"
                      : "All Sheets"
                    : cat}
                </button>
              ))}
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {filteredSheets.map((sht) => (
                <div
                  key={sht.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                        {sht.category}
                      </span>
                      <span className="text-xs font-bold text-blue-800">
                        {sht.level}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-extrabold text-slate-900">
                      {sht.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {sht.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                    <span className="text-[11px] text-slate-400">
                      {sht.fileName || sht.createdAt}
                    </span>
                    <a
                      href={sht.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download={sht.fileName || undefined}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
                    >
                      <Download className="h-3.5 w-3.5 text-amber-300" />
                      {lang === "bn" ? "PDF ওপেন / ডাউনলোড" : "Open / Download PDF"}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: COURSE & CERTIFICATE INFO */}
        {activeTab === "info" && (
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-blue-900">
                {batchInfo.courseFactsTitle}
              </h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {batchInfo.facts.map((f) => (
                  <div
                    key={f.label}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                  >
                    <div className="text-[11px] font-bold text-blue-700">
                      {f.label}
                    </div>
                    <div className="text-xs font-extrabold text-slate-900">
                      {f.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-extrabold text-blue-900">
                {batchInfo.certificateTitle}
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                {batchInfo.certificateDesc}
              </p>
              <ul className="mt-4 space-y-2 text-xs font-semibold text-slate-800 sm:text-sm">
                {batchInfo.certificateReqs.map((r, i) => (
                  <li key={r} className="flex items-start gap-2">
                    <span className="font-extrabold text-amber-600">
                      {i + 1})
                    </span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl bg-blue-50 p-3 text-xs font-bold text-blue-900">
                {batchInfo.instructorTitle}: {batchInfo.instructorName} —{" "}
                {batchInfo.instructorRole}, {batchInfo.instructorOrg}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
