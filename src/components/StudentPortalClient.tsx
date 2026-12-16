"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  KeyRound,
  Lock,
  LogOut,
  Phone,
  PlayCircle,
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
import { SheetCategory } from "@/types/academy";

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
  const [sheetFilter, setSheetFilter] = useState<"ALL" | SheetCategory>("ALL");

  const matchedEnrollment = useMemo(() => {
    if (!checkedMobile) return undefined;
    return findEnrollmentByMobile(checkedMobile);
  }, [checkedMobile, findEnrollmentByMobile]);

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
      {/* Top Student Welcome Header */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-white via-blue-50/70 to-amber-50/40 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {lang === "bn"
                  ? "ভর্তি অনুমোদিত শিক্ষার্থী"
                  : "Verified Paid Student"}
              </span>
              <span>• {loggedInStudent.mobile}</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              {lang === "bn"
                ? `স্বাগতম, ${loggedInStudent.fullName}`
                : `Welcome, ${loggedInStudent.fullName}`}
            </h1>
            <p className="mt-1 text-xs font-semibold text-blue-800 sm:text-sm">
              {loggedInStudent.courseTitle} • {loggedInStudent.district}
            </p>
          </div>

          <button
            type="button"
            onClick={logoutStudent}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 sm:text-sm"
          >
            <LogOut className="h-4 w-4" />
            {lang === "bn" ? "লগআউট" : "Logout"}
          </button>
        </div>
      </section>

      {/* Portal Navigation Tabs */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("classes")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === "classes"
                ? "bg-blue-800 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            <Video className="h-4 w-4" />
            {lang === "bn"
              ? `সকল ক্লাস ও লিংক (${classes.length})`
              : `All Classes & Links (${classes.length})`}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("sheets")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === "sheets"
                ? "bg-blue-800 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            <FileText className="h-4 w-4" />
            {lang === "bn"
              ? `সকল শিট ও PDF বই (${sheets.length})`
              : `All Sheets & PDFs (${sheets.length})`}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("info")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === "info"
                ? "bg-blue-800 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            <BookOpen className="h-4 w-4" />
            {lang === "bn" ? "কোর্স ও সনদ তথ্য" : "Course & Certificate Info"}
          </button>
        </div>

        {/* TAB 1: ALL CLASSES */}
        {activeTab === "classes" && (
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {classes.map((cls) => (
              <div
                key={cls.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-900 ring-1 ring-blue-200">
                      {cls.batch}
                    </span>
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
                  {cls.zoomLink && (
                    <a
                      href={cls.zoomLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-blue-800 px-3 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
                    >
                      <Video className="h-3.5 w-3.5 text-amber-300" />
                      {lang === "bn" ? "Zoom ক্লাস" : "Join Zoom"}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {cls.recordedLink && (
                    <a
                      href={cls.recordedLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100"
                    >
                      <PlayCircle className="h-3.5 w-3.5 text-blue-700" />
                      {lang === "bn" ? "রেকর্ডেড ভিডিও" : "Recording"}
                    </a>
                  )}
                </div>
              </div>
            ))}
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
