"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Edit3,
  ExternalLink,
  FileText,
  KeyRound,
  LogOut,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Video,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useAcademyData } from "@/context/AcademyDataContext";
import { AdminLoginCard } from "@/components/AdminLoginCard";
import { COURSES } from "@/data/courses";
import {
  ClassStatus,
  CourseClassItem,
  CourseSheetItem,
  EnrollmentStatus,
  SheetCategory,
} from "@/types/academy";

export function AdminDashboardClient() {
  const { isAdmin } = useAdminAuth();

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50">
        <AdminLoginCard />
      </div>
    );
  }

  return <AdminDashboardInner />;
}

function AdminDashboardInner() {
  const { lang } = useLanguage();
  const { adminEmail, logout } = useAdminAuth();
  const {
    enrollments,
    classes,
    sheets,
    updateEnrollmentStatus,
    resetStudentPassword,
    deleteEnrollment,
    addClass,
    updateClass,
    deleteClass,
    addSheet,
    updateSheet,
    deleteSheet,
  } = useAcademyData();

  const [activeTab, setActiveTab] = useState<
    "enrollments" | "classes" | "sheets"
  >("enrollments");

  // Enrollment filters
  const [statusFilter, setStatusFilter] = useState<"ALL" | EnrollmentStatus>(
    "ALL"
  );
  const [enrollSearch, setEnrollSearch] = useState("");

  // Class form state
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [clsCourseId, setClsCourseId] = useState<string>(COURSES[0]?.id ?? "");
  const [clsTitle, setClsTitle] = useState("");
  const [clsBatch, setClsBatch] = useState("জানুয়ারি–জুন / ২০২৭");
  const [clsTopic, setClsTopic] = useState("");
  const [clsSchedule, setClsSchedule] = useState("রাত ৯:১৫ টা (Zoom)");
  const [clsZoom, setClsZoom] = useState("");
  const [clsRecorded, setClsRecorded] = useState("");
  const [clsThumbnail, setClsThumbnail] = useState("");
  const [clsThumbNotice, setClsThumbNotice] = useState<string | null>(null);
  const [clsStatus, setClsStatus] = useState<ClassStatus>("Live");

  // Sheet form state
  const [editingSheetId, setEditingSheetId] = useState<string | null>(null);
  const [shtTitle, setShtTitle] = useState("");
  const [shtCategory, setShtCategory] =
    useState<SheetCategory>("Dictation Sheet");
  const [shtLevel, setShtLevel] = useState("60–100 WPM");
  const [shtDesc, setShtDesc] = useState("");
  const [shtUrl, setShtUrl] = useState("");
  const [shtFileName, setShtFileName] = useState<string | undefined>(undefined);
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  const pendingCount = useMemo(
    () => enrollments.filter((e) => e.status === "pending").length,
    [enrollments]
  );

  const filteredEnrollments = useMemo(() => {
    const q = enrollSearch.trim().toLowerCase();
    return enrollments.filter((e) => {
      if (statusFilter !== "ALL" && e.status !== statusFilter) return false;
      if (!q) return true;
      return (
        e.fullName.toLowerCase().includes(q) ||
        e.mobile.includes(q) ||
        e.district.toLowerCase().includes(q) ||
        e.transactionId.toLowerCase().includes(q)
      );
    });
  }, [enrollments, statusFilter, enrollSearch]);

  const resetClassForm = () => {
    setEditingClassId(null);
    setClsCourseId(COURSES[0]?.id ?? "");
    setClsTitle("");
    setClsBatch("জানুয়ারি–জুন / ২০২৭");
    setClsTopic("");
    setClsSchedule("রাত ৯:১৫ টা (Zoom)");
    setClsZoom("");
    setClsRecorded("");
    setClsThumbnail("");
    setClsThumbNotice(null);
    setClsStatus("Live");
  };

  const handleClassThumbUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setClsThumbNotice(
        lang === "bn"
          ? "শুধুমাত্র ইমেজ ফাইল (JPG/PNG/WebP) আপলোড করুন।"
          : "Please upload an image file (JPG/PNG/WebP)."
      );
      return;
    }
    if (file.size > 1024 * 1024) {
      setClsThumbNotice(
        lang === "bn"
          ? "ছবিটি ১ MB-এর বেশি; ছোট ছবি ব্যবহার করুন অথবা ইমেজ লিংক পেস্ট করুন।"
          : "Image exceeds 1 MB; please use a smaller image or paste an image URL."
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setClsThumbnail(reader.result);
        setClsThumbNotice(
          lang === "bn"
            ? `থাম্বনেইল যুক্ত হয়েছে: ${file.name}`
            : `Thumbnail attached: ${file.name}`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      courseId: clsCourseId || undefined,
      title: clsTitle.trim(),
      batch: clsBatch.trim() || "জানুয়ারি–জুন / ২০২৭",
      topic: clsTopic.trim(),
      schedule: clsSchedule.trim(),
      thumbnailUrl: clsThumbnail.trim() || undefined,
      zoomLink: clsZoom.trim(),
      recordedLink: clsRecorded.trim(),
      status: clsStatus,
    };
    if (editingClassId) {
      updateClass(editingClassId, payload);
    } else {
      addClass(payload);
    }
    resetClassForm();
  };

  const loadClassForEdit = (item: CourseClassItem) => {
    setEditingClassId(item.id);
    setClsCourseId(item.courseId ?? "");
    setClsTitle(item.title);
    setClsBatch(item.batch);
    setClsTopic(item.topic);
    setClsSchedule(item.schedule);
    setClsThumbnail(item.thumbnailUrl ?? "");
    setClsThumbNotice(null);
    setClsZoom(item.zoomLink);
    setClsRecorded(item.recordedLink);
    setClsStatus(item.status);
  };

  const resetSheetForm = () => {
    setEditingSheetId(null);
    setShtTitle("");
    setShtCategory("Dictation Sheet");
    setShtLevel("60–100 WPM");
    setShtDesc("");
    setShtUrl("");
    setShtFileName(undefined);
    setPdfNotice(null);
  };

  const handlePdfUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      setPdfNotice(
        lang === "bn"
          ? "ফাইলটি ১.৫ MB-এর বেশি; বড় PDF-এর জন্য Google Drive/Telegram লিংক ব্যবহার করুন।"
          : "PDF exceeds 1.5 MB; please paste a Google Drive or Telegram link for large files."
      );
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setShtUrl(reader.result);
        setShtFileName(file.name);
        setPdfNotice(
          lang === "bn"
            ? `PDF সংযুক্ত হয়েছে: ${file.name}`
            : `Attached PDF: ${file.name}`
        );
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSheet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shtUrl.trim()) return;
    const payload = {
      title: shtTitle.trim(),
      category: shtCategory,
      level: shtLevel.trim() || "All Batches",
      description: shtDesc.trim(),
      pdfUrl: shtUrl.trim(),
      fileName: shtFileName,
    };
    if (editingSheetId) {
      updateSheet(editingSheetId, payload);
    } else {
      addSheet(payload);
    }
    resetSheetForm();
  };

  const loadSheetForEdit = (item: CourseSheetItem) => {
    setEditingSheetId(item.id);
    setShtTitle(item.title);
    setShtCategory(item.category);
    setShtLevel(item.level);
    setShtDesc(item.description);
    setShtUrl(item.pdfUrl);
    setShtFileName(item.fileName);
    setPdfNotice(null);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Admin Header */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-white via-blue-50/70 to-amber-50/50 py-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-900">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
              <span>Admin Control Center • {adminEmail}</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold text-slate-900 sm:text-4xl">
              {lang === "bn"
                ? "অ্যাডমিন ড্যাশবোর্ড (ভর্তি, ক্লাস ও PDF শিট)"
                : "Admin Dashboard (Approvals, Classes & PDF Sheets)"}
            </h1>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              {lang === "bn"
                ? "পেমেন্ট যাচাই করে শিক্ষার্থী অনুমোদন দিন, নতুন ক্লাস লিংক এবং PDF শিট যুক্ত বা আপডেট করুন।"
                : "Approve paid student enrollments, manage Zoom/recorded class links, and publish PDF sheets."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/poster"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-blue-900 sm:text-sm"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              {lang === "bn" ? "পোস্টার স্টুডিও" : "Poster Studio"}
            </Link>
            <Link
              href="/student"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 hover:bg-slate-50 sm:text-sm"
            >
              {lang === "bn" ? "শিক্ষার্থী পোর্টাল" : "Student Portal"}
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-700 hover:bg-rose-100 sm:text-sm"
            >
              <LogOut className="h-4 w-4" />
              {lang === "bn" ? "লগআউট" : "Logout"}
            </button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => setActiveTab("enrollments")}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold transition sm:text-sm ${
              activeTab === "enrollments"
                ? "bg-blue-800 text-white shadow-sm"
                : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
            }`}
          >
            <Users className="h-4 w-4" />
            <span>
              {lang === "bn" ? "ভর্তি অনুমোদন" : "Enrollment Approvals"} (
              {enrollments.length})
            </span>
            {pendingCount > 0 && (
              <span className="rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-extrabold text-slate-950">
                {pendingCount} pending
              </span>
            )}
          </button>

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
            <span>
              {lang === "bn" ? "ক্লাস ও লিংক ম্যানেজার" : "Classes & Links"} (
              {classes.length})
            </span>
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
            <span>
              {lang === "bn" ? "PDF শিট ম্যানেজার" : "Sheets & PDFs"} (
              {sheets.length})
            </span>
          </button>
        </div>

        {/* TAB 1: ENROLLMENTS & APPROVALS */}
        {activeTab === "enrollments" && (
          <div className="mt-6 space-y-5">
            <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={enrollSearch}
                  onChange={(e) => setEnrollSearch(e.target.value)}
                  placeholder={
                    lang === "bn"
                      ? "নাম, মোবাইল নম্বর, জেলা বা TrxID দিয়ে খুঁজুন..."
                      : "Search by name, mobile, district, or TrxID..."
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-4 pl-10 text-sm outline-none focus:border-blue-700 focus:bg-white"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["ALL", "pending", "approved", "rejected"] as const).map(
                  (st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setStatusFilter(st)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                        statusFilter === st
                          ? "bg-blue-800 text-white"
                          : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {filteredEnrollments.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900">
                        {item.fullName}
                      </h3>
                      <p className="text-xs font-bold text-blue-800">
                        Mobile: {item.mobile} • {item.district}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {item.status === "approved" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          Approved
                        </span>
                      )}
                      {item.status === "pending" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                          <Clock className="h-3 w-3" />
                          Pending
                        </span>
                      )}
                      {item.status === "rejected" && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
                          <XCircle className="h-3 w-3" />
                          Rejected
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 ring-1 ring-slate-200/70">
                    <div>
                      <span className="text-slate-400">Payment:</span>{" "}
                      <strong>{item.paymentMethod}</strong> ({item.senderNumber})
                    </div>
                    <div>
                      <span className="text-slate-400">TrxID:</span>{" "}
                      <strong>{item.transactionId}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">FB:</span>{" "}
                      <strong>{item.facebookName}</strong>
                    </div>
                    <div>
                      <span className="text-slate-400">Portal Password:</span>{" "}
                      <strong>
                        {item.password ? "Set by student" : "First login pending"}
                      </strong>
                    </div>
                    <div className="col-span-2 truncate">
                      <span className="text-slate-400">Course:</span>{" "}
                      <strong>{item.courseTitle}</strong>
                    </div>
                  </div>

                  {/* Per-Student Course Progress Bar */}
                  {(() => {
                    const validIds = new Set(classes.map((c) => c.id));
                    const completedCount = (item.completedClassIds ?? []).filter(
                      (id) => validIds.has(id)
                    ).length;
                    const percent =
                      classes.length > 0
                        ? Math.round((completedCount / classes.length) * 100)
                        : 0;
                    return (
                      <div className="mt-3 rounded-xl border border-slate-200/80 bg-white px-3 py-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="font-bold text-slate-700">
                            {lang === "bn" ? "কোর্স অগ্রগতি" : "Course Progress"}
                          </span>
                          <span className="font-extrabold text-emerald-700">
                            {completedCount} / {classes.length} ({percent}%)
                          </span>
                        </div>
                        <div
                          className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200"
                          role="progressbar"
                          aria-valuenow={percent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-700 to-emerald-500 transition-all duration-300"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                      </div>
                    );
                  })()}

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {item.status !== "approved" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateEnrollmentStatus(item.id, "approved")
                        }
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-emerald-800"
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {lang === "bn" ? "অনুমোদন দিন" : "Approve"}
                      </button>
                    )}

                    {item.status !== "rejected" && (
                      <button
                        type="button"
                        onClick={() =>
                          updateEnrollmentStatus(item.id, "rejected")
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-900 hover:bg-amber-100"
                      >
                        <XCircle className="h-3.5 w-3.5" />
                        {lang === "bn" ? "বাতিল" : "Reject"}
                      </button>
                    )}

                    {item.password && (
                      <button
                        type="button"
                        onClick={() => resetStudentPassword(item.id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100"
                      >
                        <KeyRound className="h-3.5 w-3.5" />
                        {lang === "bn" ? "পাসওয়ার্ড রিসেট" : "Reset Password"}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => deleteEnrollment(item.id)}
                      className="ml-auto inline-flex items-center gap-1 rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {lang === "bn" ? "ডিলিট" : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: ADD / EDIT CLASSES & LINKS */}
        {activeTab === "classes" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveClass}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-blue-900">
                  {editingClassId
                    ? lang === "bn"
                      ? "ক্লাস আপডেট করুন"
                      : "Update Class"
                    : lang === "bn"
                    ? "নতুন ক্লাস ও লিংক যুক্ত করুন"
                    : "Add New Class & Link"}
                </h2>
                {editingClassId && (
                  <button
                    type="button"
                    onClick={resetClassForm}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "কোর্স নির্বাচন করুন" : "Course"}
                </label>
                <select
                  value={clsCourseId}
                  onChange={(e) => setClsCourseId(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-700"
                >
                  <option value="">
                    {lang === "bn" ? "সকল কোর্স / সাধারণ" : "All Courses / General"}
                  </option>
                  {COURSES.map((course) => (
                    <option key={course.id} value={course.id}>
                      {lang === "bn" ? course.badgeBn : course.badge}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "ক্লাসের শিরোনাম *" : "Class Title *"}
                </label>
                <input
                  type="text"
                  required
                  value={clsTitle}
                  onChange={(e) => setClsTitle(e.target.value)}
                  placeholder="ক্লাস ০৪: বাংলা ডিকটেশন ৬০ WPM"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    {lang === "bn" ? "ব্যাচ" : "Batch"}
                  </label>
                  <input
                    type="text"
                    value={clsBatch}
                    onChange={(e) => setClsBatch(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    {lang === "bn" ? "স্ট্যাটাস" : "Status"}
                  </label>
                  <select
                    value={clsStatus}
                    onChange={(e) =>
                      setClsStatus(e.target.value as ClassStatus)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-700"
                  >
                    <option value="Live">Live</option>
                    <option value="Upcoming">Upcoming</option>
                    <option value="Recorded">Recorded</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "সময়সূচি" : "Schedule"}
                </label>
                <input
                  type="text"
                  value={clsSchedule}
                  onChange={(e) => setClsSchedule(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "বিষয়বস্তু / নোট" : "Topic / Notes"}
                </label>
                <textarea
                  rows={2}
                  value={clsTopic}
                  onChange={(e) => setClsTopic(e.target.value)}
                  placeholder="যে টপিক শেখানো হবে..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "Zoom / লাইভ ক্লাস লিংক" : "Live Zoom Link"}
                </label>
                <input
                  type="url"
                  value={clsZoom}
                  onChange={(e) => setClsZoom(e.target.value)}
                  placeholder="https://zoom.us/j/..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn"
                    ? "ক্লাস ভিডিও / ফেসবুক পোস্ট লিংক *"
                    : "Class Video / Facebook Post Link"}
                </label>
                <input
                  type="url"
                  value={clsRecorded}
                  onChange={(e) => setClsRecorded(e.target.value)}
                  placeholder="https://iframe.mediadelivery.net/play/... বা YouTube / Drive / Facebook"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
                <p className="mt-1 text-[11px] text-slate-500">
                  {lang === "bn"
                    ? "Bunny Stream, YouTube, Google Drive, Vimeo বা MP4 লিংক দিলে ওয়েবসাইটের ভেতরেই প্লে হবে; ফেসবুক লিংক দিলে 'Watch on Facebook' বাটন দেখাবে।"
                    : "Bunny Stream, YouTube, Drive, Vimeo, or MP4 links play inside the site; Facebook links show a 'Watch on Facebook' button."}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn"
                    ? "ক্লাস কার্ড থাম্বনেইল (ছবির লিংক বা আপলোড)"
                    : "Class Card Thumbnail (Image URL or Upload)"}
                </label>
                <input
                  type="text"
                  value={clsThumbnail}
                  onChange={(e) => setClsThumbnail(e.target.value)}
                  placeholder="/banner.jpg অথবা https://..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100">
                    <Upload className="h-3.5 w-3.5" />
                    <span>
                      {lang === "bn" ? "থাম্বনেইল আপলোড (<1MB)" : "Upload Thumbnail (<1MB)"}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp,image/gif"
                      onChange={handleClassThumbUpload}
                      className="hidden"
                    />
                  </label>
                  {clsThumbnail && (
                    <button
                      type="button"
                      onClick={() => {
                        setClsThumbnail("");
                        setClsThumbNotice(null);
                      }}
                      className="text-xs font-bold text-rose-600 hover:underline"
                    >
                      {lang === "bn" ? "বাদ দিন" : "Clear"}
                    </button>
                  )}
                </div>
                {clsThumbNotice && (
                  <p className="mt-1 text-xs font-semibold text-blue-800">
                    {clsThumbNotice}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-3 text-sm font-extrabold text-white hover:bg-blue-900"
              >
                <Plus className="h-4 w-4 text-amber-300" />
                {editingClassId
                  ? lang === "bn"
                    ? "ক্লাস আপডেট করুন"
                    : "Update Class"
                  : lang === "bn"
                  ? "ক্লাস যুক্ত করুন"
                  : "Add Class"}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {classes.map((cls) => (
                <div
                  key={cls.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-1 items-start gap-3">
                      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={(() => {
                            const raw = cls.thumbnailUrl?.trim();
                            if (!raw) return "/banner.jpg";
                            if (raw.startsWith("/") && !raw.startsWith("//")) return raw;
                            if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(raw)) return raw;
                            try {
                              const parsed = new URL(raw);
                              return parsed.protocol === "https:" || parsed.protocol === "http:"
                                ? raw
                                : "/banner.jpg";
                            } catch {
                              return "/banner.jpg";
                            }
                          })()}
                          alt={cls.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-900">
                          {(() => {
                            const c = COURSES.find((item) => item.id === cls.courseId);
                            return c ? (lang === "bn" ? c.badgeBn : c.badge) : cls.batch;
                          })()}{" "}
                          • {cls.status}
                        </span>
                        <h3 className="mt-1.5 text-base font-extrabold text-slate-900">
                          {cls.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-600">{cls.topic}</p>
                        <p className="mt-1 text-xs font-semibold text-blue-800">
                          {cls.schedule}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => loadClassForEdit(cls)}
                        className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteClass(cls.id)}
                        className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: ADD / EDIT SHEETS & PDFS */}
        {activeTab === "sheets" && (
          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleSaveSheet}
              className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-extrabold text-blue-900">
                  {editingSheetId
                    ? lang === "bn"
                      ? "PDF শিট আপডেট করুন"
                      : "Update Sheet / PDF"
                    : lang === "bn"
                    ? "নতুন PDF শিট যুক্ত করুন"
                    : "Add New PDF Sheet"}
                </h2>
                {editingSheetId && (
                  <button
                    type="button"
                    onClick={resetSheetForm}
                    className="text-xs font-bold text-rose-600 hover:underline"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "শিট / বইয়ের শিরোনাম *" : "Sheet / Book Title *"}
                </label>
                <input
                  type="text"
                  required
                  value={shtTitle}
                  onChange={(e) => setShtTitle(e.target.value)}
                  placeholder="বাংলা ডিকটেশন শিট - ০২"
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    {lang === "bn" ? "ক্যাটাগরি" : "Category"}
                  </label>
                  <select
                    value={shtCategory}
                    onChange={(e) =>
                      setShtCategory(e.target.value as SheetCategory)
                    }
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-700"
                  >
                    <option value="Dictation Sheet">Dictation Sheet</option>
                    <option value="PDF Book">PDF Book</option>
                    <option value="Brief Sheet">Brief Sheet</option>
                    <option value="Study Material">Study Material</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600">
                    {lang === "bn" ? "গতি / লেভেল" : "Speed / Level"}
                  </label>
                  <input
                    type="text"
                    value={shtLevel}
                    onChange={(e) => setShtLevel(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn" ? "বিবরণ" : "Description"}
                </label>
                <textarea
                  rows={2}
                  value={shtDesc}
                  onChange={(e) => setShtDesc(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  {lang === "bn"
                    ? "PDF লিংক (Google Drive / Telegram / URL) *"
                    : "PDF Link URL *"}
                </label>
                <input
                  type="text"
                  required
                  value={shtUrl}
                  onChange={(e) => setShtUrl(e.target.value)}
                  placeholder="https://drive.google.com/..."
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-900 hover:bg-blue-100">
                  <Upload className="h-4 w-4" />
                  <span>
                    {lang === "bn"
                      ? "অথবা সরাসরি PDF ফাইল আপলোড করুন (<1.5MB)"
                      : "Or Upload PDF File (<1.5MB)"}
                  </span>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handlePdfUpload}
                    className="hidden"
                  />
                </label>
                {pdfNotice && (
                  <p className="mt-1.5 text-xs font-semibold text-blue-800">
                    {pdfNotice}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-4 py-3 text-sm font-extrabold text-white hover:bg-blue-900"
              >
                <Plus className="h-4 w-4 text-amber-300" />
                {editingSheetId
                  ? lang === "bn"
                    ? "শিট আপডেট করুন"
                    : "Update Sheet"
                  : lang === "bn"
                  ? "PDF শিট যুক্ত করুন"
                  : "Add PDF Sheet"}
              </button>
            </form>

            <div className="space-y-4 lg:col-span-7">
              {sheets.map((sht) => (
                <div
                  key={sht.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-900">
                        {sht.category} • {sht.level}
                      </span>
                      <h3 className="mt-2 text-base font-extrabold text-slate-900">
                        {sht.title}
                      </h3>
                      <p className="mt-1 text-xs text-slate-600">
                        {sht.description}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <a
                        href={sht.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-slate-200"
                        title="Open PDF"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => loadSheetForEdit(sht)}
                        className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 hover:bg-blue-100"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteSheet(sht.id)}
                        className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 hover:bg-rose-100"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
