"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  Edit3,
  ImagePlus,
  LogOut,
  RotateCcw,
  Save,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAdminAuth } from "@/context/AdminAuthContext";
import { useJobHolders } from "@/context/JobHoldersContext";
import { AdminLoginCard } from "@/components/AdminLoginCard";
import { renderPosterToCanvas } from "@/lib/posterRenderer";
import { JobCategory, JobHolder, PosterConfig } from "@/types/academy";

const DEFAULT_CONFIG: PosterConfig = {
  topBadge: "GOVT JOB",
  showCursor: true,
  brandTop: "Multilingual Shorthand",
  brandBottom: "Training Academy",
  useAcademyLogo: true,
  congratsText: "CONGRATS",
  subtitle: "for successfully getting a govt. job",
  bannerLine1: "REG NO: 3391 • R.C. NO: 401",
  bannerLine2: "SHORTHAND ACADEMY STUDENT GOT HIRED",
  studentName: "Nusrat Jahan Mim",
  designation: "Steno-Typist cum Computer Operator",
  organization: "Ministry of Public Administration",
  location: "Bangladesh Secretariat, Dhaka",
  batchNumber: "12",
  batchLabel: "BATCH",
  studentImageUrl: "/students/student-1.jpg",
  imageZoom: 1.0,
  imageOffsetX: 0,
  imageOffsetY: 0,
  theme: "victory-emerald",
  showFlags: true,
  showSilhouettes: true,
  showTrophy: true,
  category: "GOVT JOB",
  shorthandSpeed: "85 BN / 105 EN WPM",
};

const QUICK_PRESETS: Array<{ label: string; config: Partial<PosterConfig> }> = [
  {
    label: "Demo Style (Intern)",
    config: {
      topBadge: "INTERN",
      showCursor: true,
      brandTop: "Multilingual Shorthand",
      brandBottom: "Training Academy",
      useAcademyLogo: true,
      congratsText: "CONGRATS",
      subtitle: "for successfully getting an internship",
      bannerLine1: "BAIUST • SHORTHAND ACADEMY",
      bannerLine2: "STUDENT GOT HIRED",
      studentName: "Sunjana Alam Purba",
      designation: "Bilingual Documentation & Exec. Assistant",
      organization: "Potential Inc.",
      location: "Seoul, South Korea",
      batchNumber: "12",
      studentImageUrl: "/students/student-5.jpg",
      theme: "victory-emerald",
      category: "INTERN",
      shorthandSpeed: "110 EN WPM",
    },
  },
  {
    label: "Ministry Govt. Job",
    config: {
      topBadge: "GOVT JOB",
      showCursor: true,
      brandTop: "Multilingual Shorthand",
      brandBottom: "Training Academy",
      useAcademyLogo: true,
      congratsText: "CONGRATS",
      subtitle: "for successfully getting a govt. job",
      bannerLine1: "85 BN / 105 EN WPM • REG: 3391",
      bannerLine2: "SHORTHAND STUDENT GOT SELECTED",
      studentName: "Nusrat Jahan Mim",
      designation: "Steno-Typist cum Computer Operator",
      organization: "Ministry of Public Administration",
      location: "Bangladesh Secretariat, Dhaka",
      batchNumber: "12",
      studentImageUrl: "/students/student-1.jpg",
      theme: "victory-emerald",
      category: "GOVT JOB",
      shorthandSpeed: "85 BN / 105 EN WPM",
    },
  },
  {
    label: "Royal Academy Navy",
    config: {
      topBadge: "HIGH COURT",
      showCursor: true,
      brandTop: "Multilingual Shorthand",
      brandBottom: "Training Academy",
      useAcademyLogo: true,
      congratsText: "CONGRATS",
      subtitle: "for successfully getting appointed",
      bannerLine1: "115 WPM PITMAN SHORTHAND",
      bannerLine2: "PERSONAL ASSISTANT SELECTED",
      studentName: "Md. Tariqul Islam",
      designation: "Personal Assistant (PA)",
      organization: "Bangladesh Supreme Court",
      location: "Shahbagh, Dhaka",
      batchNumber: "12",
      studentImageUrl: "/students/student-2.jpg",
      theme: "royal-navy",
      category: "COURT",
      shorthandSpeed: "90 BN / 115 EN WPM",
    },
  },
];

const SAMPLE_PHOTOS = [
  "/students/student-1.jpg",
  "/students/student-2.jpg",
  "/students/student-3.jpg",
  "/students/student-4.jpg",
  "/students/student-5.jpg",
  "/students/student-6.jpg",
];

function buildConfigFromStudent(match: JobHolder): PosterConfig {
  return {
    ...DEFAULT_CONFIG,
    topBadge: match.category,
    subtitle:
      match.category === "INTERN"
        ? "for successfully getting an internship"
        : "for successfully getting a job",
    bannerLine1: `${match.shorthandSpeed} • ${match.instituteOrDept}`,
    bannerLine2: "SHORTHAND ACADEMY STUDENT GOT HIRED",
    studentName: match.name,
    designation: match.designation,
    organization: match.organization,
    location: match.location,
    batchNumber: match.batch,
    studentImageUrl: match.imageUrl,
    category: match.category,
    shorthandSpeed: match.shorthandSpeed,
  };
}

function createCompactDataUrl(
  source: HTMLCanvasElement | HTMLImageElement,
  size: number,
  quality = 0.82
): string {
  const tmp = document.createElement("canvas");
  tmp.width = size;
  tmp.height = size;
  const ctx = tmp.getContext("2d");
  if (!ctx) return "";
  if (source instanceof HTMLCanvasElement) {
    ctx.drawImage(source, 0, 0, size, size);
  } else {
    const ratio = source.naturalWidth / source.naturalHeight || 1;
    let dw = size;
    let dh = size;
    if (ratio > 1) {
      dw = size * ratio;
    } else {
      dh = size / ratio;
    }
    ctx.drawImage(source, (size - dw) / 2, (size - dh) / 2, dw, dh);
  }
  return tmp.toDataURL("image/jpeg", quality);
}

export function PosterStudioClient() {
  const { isAdmin } = useAdminAuth();
  const searchParams = useSearchParams();
  const studentIdParam = searchParams.get("studentId");

  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-slate-50">
        <AdminLoginCard />
      </div>
    );
  }

  return (
    <PosterStudioInner
      key={studentIdParam ?? "default"}
      studentIdParam={studentIdParam}
    />
  );
}

function PosterStudioInner({
  studentIdParam,
}: {
  studentIdParam: string | null;
}) {
  const { lang, t } = useLanguage();
  const { adminEmail, logout } = useAdminAuth();
  const {
    jobHolders,
    addJobHolder,
    updateJobHolder,
    deleteJobHolder,
    resetJobHolders,
  } = useJobHolders();

  const initialMatch = studentIdParam
    ? jobHolders.find((h) => h.id === studentIdParam)
    : undefined;

  const [editingId, setEditingId] = useState<string | null>(
    initialMatch ? initialMatch.id : null
  );
  const [config, setConfig] = useState<PosterConfig>(() =>
    initialMatch ? buildConfigFromStudent(initialMatch) : DEFAULT_CONFIG
  );
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);
  const academyLogoRef = useRef<HTMLImageElement | null>(null);

  // Load Academy Logo once
  useEffect(() => {
    let active = true;
    const logo = new window.Image();
    logo.crossOrigin = "anonymous";
    logo.onload = () => {
      if (!active) return;
      academyLogoRef.current = logo;
      if (canvasRef.current) {
        renderPosterToCanvas(
          canvasRef.current,
          config,
          loadedImageRef.current,
          logo
        );
      }
    };
    logo.src = "/academy-logo.jpg";
    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Load student image and redraw canvas whenever config changes
  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      loadedImageRef.current = img;
      if (canvasRef.current) {
        renderPosterToCanvas(
          canvasRef.current,
          config,
          img,
          academyLogoRef.current
        );
      }
    };
    img.onerror = () => {
      if (!active) return;
      loadedImageRef.current = null;
      if (canvasRef.current) {
        renderPosterToCanvas(
          canvasRef.current,
          config,
          null,
          academyLogoRef.current
        );
      }
    };
    img.src = config.studentImageUrl;

    if (canvasRef.current) {
      renderPosterToCanvas(
        canvasRef.current,
        config,
        loadedImageRef.current,
        academyLogoRef.current
      );
    }

    return () => {
      active = false;
    };
  }, [config]);

  const updateField = <K extends keyof PosterConfig>(
    key: K,
    value: PosterConfig[K]
  ) => {
    setSavedNotice(null);
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const processImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") return;
      const img = new window.Image();
      img.onload = () => {
        const compactPhoto = createCompactDataUrl(img, 512, 0.88);
        setSavedNotice(null);
        setConfig((prev) => ({
          ...prev,
          studentImageUrl: compactPhoto || (reader.result as string),
          imageZoom: 1,
          imageOffsetX: 0,
          imageOffsetY: 0,
        }));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processImageFile(file);
  };

  const triggerDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return false;
    renderPosterToCanvas(
      canvas,
      config,
      loadedImageRef.current,
      academyLogoRef.current
    );
    const dataUrl = canvas.toDataURL("image/png");
    const slug =
      config.studentName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "student";
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = `${slug}-congrats-poster.png`;
    a.click();
    return true;
  };

  const saveOrUpdateStudentAndPoster = (alsoDownload: boolean) => {
    const canvas = canvasRef.current;
    let storedPosterUrl: string | undefined;
    if (canvas) {
      renderPosterToCanvas(
        canvas,
        config,
        loadedImageRef.current,
        academyLogoRef.current
      );
      storedPosterUrl = createCompactDataUrl(canvas, 640, 0.82);
    }

    if (alsoDownload) {
      triggerDownloadPng();
    }

    const payload = {
      name: config.studentName.trim() || "Academy Graduate",
      nameBn: config.studentName.trim() || "একাডেমি শিক্ষার্থী",
      designation: config.designation.trim() || "Stenographer",
      designationBn: config.designation.trim() || "সাঁটলিপিকার",
      organization: config.organization.trim() || "Govt. Organization",
      organizationBn: config.organization.trim() || "সরকারি প্রতিষ্ঠান",
      location: config.location.trim() || "Dhaka, Bangladesh",
      locationBn: config.location.trim() || "ঢাকা, বাংলাদেশ",
      batch: config.batchNumber.trim() || "12",
      category: config.category,
      instituteOrDept: config.bannerLine1.trim() || "Shorthand Academy",
      shorthandSpeed: config.shorthandSpeed.trim() || "100 WPM",
      imageUrl: config.studentImageUrl,
      posterUrl: storedPosterUrl,
    };

    if (editingId) {
      updateJobHolder(editingId, payload);
      setSavedNotice(
        alsoDownload
          ? lang === "bn"
            ? "পোস্টার ডাউনলোড এবং হায়ার ইনফো আপডেট করা হয়েছে!"
            : "Poster downloaded & student Hire Info updated!"
          : lang === "bn"
          ? "শিক্ষার্থীর তথ্য ও পোস্টার আপডেট করা হয়েছে!"
          : "Student Hire Info & poster updated!"
      );
    } else {
      addJobHolder({
        ...payload,
        placedDate: "December 2026",
      });
      setSavedNotice(
        alsoDownload
          ? lang === "bn"
            ? "পোস্টার ব্যানার ডাউনলোড হয়েছে এবং শিক্ষার্থীর তথ্য ও ব্যানার চাকরিপ্রাপ্ত (Hire Info) পেজে সংরক্ষিত হয়েছে!"
            : "Poster banner downloaded & saved with student's Hire Info!"
          : t.posterPage.savedToast
      );
    }
  };

  const loadStudentForEdit = (holder: JobHolder) => {
    setEditingId(holder.id);
    setSavedNotice(null);
    setConfig((prev) => ({
      ...prev,
      ...buildConfigFromStudent(holder),
      imageZoom: 1,
      imageOffsetX: 0,
      imageOffsetY: 0,
    }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEditMode = () => {
    setEditingId(null);
    setSavedNotice(null);
    setConfig(DEFAULT_CONFIG);
  };

  const handleDeleteHolder = (holder: JobHolder) => {
    deleteJobHolder(holder.id);
    if (editingId === holder.id) {
      cancelEditMode();
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Studio Header (White Theme + Admin Session Controls) */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-white via-blue-50/70 to-amber-50/50 py-8 text-slate-900 sm:py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
              <span>
                {t.posterPage.eyebrow} • {adminEmail}
              </span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.posterPage.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              {t.posterPage.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/job-holders"
              className="inline-flex items-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-2.5 text-sm font-bold text-blue-900 shadow-sm transition hover:bg-blue-50"
            >
              {t.nav.jobHolders}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-bold text-rose-700 transition hover:bg-rose-100"
            >
              <LogOut className="h-4 w-4" />
              <span>{lang === "bn" ? "লগআউট" : "Logout"}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Editing Banner if updating an existing student */}
      {editingId && (
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-5 py-3 text-sm font-bold text-amber-950">
            <div className="flex items-center gap-2">
              <Edit3 className="h-4 w-4 text-amber-600" />
              <span>
                {lang === "bn"
                  ? `এডিট মোড: "${config.studentName}"-এর তথ্য ও পোস্টার আপডেট করছেন`
                  : `Edit Mode: Updating "${config.studentName}"`}
              </span>
            </div>
            <button
              type="button"
              onClick={cancelEditMode}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-extrabold text-slate-700 ring-1 ring-amber-300 hover:bg-amber-100"
            >
              <XCircle className="h-3.5 w-3.5" />
              {lang === "bn" ? "নতুন পোস্টার বানান" : "Cancel Edit (New Poster)"}
            </button>
          </div>
        </div>
      )}

      {/* Main Editor + Live Preview */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Controls Panel */}
        <div className="space-y-6 lg:col-span-6">
          {/* 1. Prominent Upload Student Photo Box */}
          <div className="rounded-2xl border border-blue-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
                1.{" "}
                {lang === "bn"
                  ? "শিক্ষার্থীর ছবি আপলোড করুন"
                  : "Upload Student Photo"}
              </h2>
              <button
                type="button"
                onClick={() =>
                  setConfig((prev) => ({
                    ...prev,
                    imageZoom: 1,
                    imageOffsetX: 0,
                    imageOffsetY: 0,
                  }))
                }
                className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Reset Framing
              </button>
            </div>

            <label
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`mt-3 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed p-5 text-center transition ${
                isDragging
                  ? "border-blue-500 bg-blue-50"
                  : "border-blue-200 bg-slate-50 hover:border-blue-400 hover:bg-blue-50/50"
              }`}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-800 text-amber-300 shadow">
                <Upload className="h-5 w-5" />
              </div>
              <div className="text-sm font-extrabold text-slate-800">
                {lang === "bn"
                  ? "ছবি আপলোড করতে ক্লিক করুন বা এখানে ড্র্যাগ করুন"
                  : "Click to upload student photo or drag & drop"}
              </div>
              <div className="text-xs text-slate-500">
                JPG, PNG, WEBP —{" "}
                {lang === "bn"
                  ? "স্বয়ংক্রিয়ভাবে পোস্টার ফ্রেমে সেট হবে"
                  : "Automatically framed inside the poster"}
              </div>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>

            {/* Sample Quick Portraits */}
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-500">
                {lang === "bn"
                  ? "অথবা ডেমো ছবি বেছে নিন:"
                  : "Or pick a sample photo:"}
              </span>
              <div className="flex items-center gap-1.5">
                {SAMPLE_PHOTOS.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => updateField("studentImageUrl", src)}
                    title={`Sample portrait ${idx + 1}`}
                    className={`h-9 w-9 overflow-hidden rounded-lg border-2 transition ${
                      config.studentImageUrl === src
                        ? "border-blue-700 ring-2 ring-blue-500/30"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`Sample ${idx + 1}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Zoom</span>
                  <span>{config.imageZoom.toFixed(2)}x</span>
                </label>
                <input
                  type="range"
                  min={0.85}
                  max={2.0}
                  step={0.05}
                  value={config.imageZoom}
                  onChange={(e) =>
                    updateField("imageZoom", parseFloat(e.target.value))
                  }
                  className="mt-1 w-full accent-blue-800"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Pan X</span>
                  <span>{config.imageOffsetX}px</span>
                </label>
                <input
                  type="range"
                  min={-80}
                  max={80}
                  step={2}
                  value={config.imageOffsetX}
                  onChange={(e) =>
                    updateField("imageOffsetX", parseInt(e.target.value, 10))
                  }
                  className="mt-1 w-full accent-blue-800"
                />
              </div>
              <div>
                <label className="flex justify-between text-xs font-semibold text-slate-600">
                  <span>Pan Y</span>
                  <span>{config.imageOffsetY}px</span>
                </label>
                <input
                  type="range"
                  min={-80}
                  max={80}
                  step={2}
                  value={config.imageOffsetY}
                  onChange={(e) =>
                    updateField("imageOffsetY", parseInt(e.target.value, 10))
                  }
                  className="mt-1 w-full accent-blue-800"
                />
              </div>
            </div>
          </div>

          {/* 2. Quick Presets & Load Existing Student */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
              2. Quick Templates &amp; Load Student to Edit
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSavedNotice(null);
                    setConfig((prev) => ({ ...prev, ...preset.config }));
                  }}
                  className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 transition hover:bg-blue-800 hover:text-white"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="mt-4">
              <label
                htmlFor="load-existing-student"
                className="block text-xs font-bold text-slate-600"
              >
                {t.posterPage.loadPreset}
              </label>
              <select
                id="load-existing-student"
                value={editingId ?? ""}
                onChange={(e) => {
                  const found = jobHolders.find((h) => h.id === e.target.value);
                  if (found) loadStudentForEdit(found);
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-blue-700"
              >
                <option value="">
                  -- Create New Student or Pick Existing to Update --
                </option>
                {jobHolders.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.organization} (Batch {h.batch})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 3. Poster Content Fields */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
              3. Poster Text &amp; Hire Info Details
            </h2>

            <div className="mt-4 grid gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Top-Left Pill Badge
                </label>
                <input
                  type="text"
                  value={config.topBadge}
                  onChange={(e) => updateField("topBadge", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Job Category (Hire Info)
                </label>
                <select
                  value={config.category}
                  onChange={(e) =>
                    updateField("category", e.target.value as JobCategory)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-700"
                >
                  <option value="GOVT JOB">GOVT JOB</option>
                  <option value="COURT">COURT</option>
                  <option value="BANK">BANK</option>
                  <option value="CORPORATE">CORPORATE</option>
                  <option value="INTERN">INTERN</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Top-Right Brand Line 1
                </label>
                <input
                  type="text"
                  value={config.brandTop}
                  onChange={(e) => updateField("brandTop", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Top-Right Brand Line 2
                </label>
                <input
                  type="text"
                  value={config.brandBottom}
                  onChange={(e) => updateField("brandBottom", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Main Headline
                </label>
                <input
                  type="text"
                  value={config.congratsText}
                  onChange={(e) => updateField("congratsText", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={config.subtitle}
                  onChange={(e) => updateField("subtitle", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600">
                  White Banner Line 1 (Institute / Speed)
                </label>
                <input
                  type="text"
                  value={config.bannerLine1}
                  onChange={(e) => updateField("bannerLine1", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600">
                  White Banner Line 2 (Highlight Text)
                </label>
                <input
                  type="text"
                  value={config.bannerLine2}
                  onChange={(e) => updateField("bannerLine2", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Student Full Name
                </label>
                <input
                  type="text"
                  value={config.studentName}
                  onChange={(e) => updateField("studentName", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Job Designation / Role
                </label>
                <input
                  type="text"
                  value={config.designation}
                  onChange={(e) => updateField("designation", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Organization / Ministry
                </label>
                <input
                  type="text"
                  value={config.organization}
                  onChange={(e) => updateField("organization", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Location
                </label>
                <input
                  type="text"
                  value={config.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Batch Number
                </label>
                <input
                  type="text"
                  value={config.batchNumber}
                  onChange={(e) => updateField("batchNumber", e.target.value)}
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Shorthand Speed (Hire Info)
                </label>
                <input
                  type="text"
                  value={config.shorthandSpeed}
                  onChange={(e) =>
                    updateField("shorthandSpeed", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-700"
                />
              </div>
            </div>
          </div>

          {/* 4. Theme & Decorative Layers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-blue-900">
              4. Poster Theme &amp; Elements
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  { id: "victory-emerald", label: "Victory Emerald (Demo)" },
                  { id: "royal-navy", label: "Royal Academy Navy" },
                  { id: "golden-court", label: "Golden Court" },
                ] as const
              ).map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => updateField("theme", th.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    config.theme === th.id
                      ? "bg-blue-800 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {(
                [
                  { key: "useAcademyLogo", label: "Academy Logo" },
                  { key: "showFlags", label: "BD Flags" },
                  { key: "showSilhouettes", label: "Crowd Art" },
                  { key: "showTrophy", label: "Gold Trophy" },
                  { key: "showCursor", label: "Cursor Icon" },
                ] as const
              ).map((toggle) => (
                <label
                  key={toggle.key}
                  className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700"
                >
                  <input
                    type="checkbox"
                    checked={config[toggle.key]}
                    onChange={(e) => updateField(toggle.key, e.target.checked)}
                    className="h-4 w-4 accent-blue-800"
                  />
                  <span>{toggle.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Canvas Live Preview + Generate, Download & Store Actions */}
        <div className="lg:col-span-6">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Live 1080 × 1080 Poster Preview
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-900">
                <ImagePlus className="h-3 w-3 text-blue-700" />
                PNG Export Ready
              </span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 shadow-inner">
              <canvas
                ref={canvasRef}
                width={1080}
                height={1080}
                className="block h-auto w-full"
              />
            </div>

            {/* Primary 1-click Generate/Update, Download & Store to Hire Info */}
            <button
              type="button"
              onClick={() => saveOrUpdateStudentAndPoster(true)}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-4 text-sm font-extrabold text-white shadow-lg transition hover:bg-blue-900"
            >
              {editingId ? (
                <Save className="h-4 w-4 text-amber-300" />
              ) : (
                <Sparkles className="h-4 w-4 text-amber-300" />
              )}
              <span>
                {editingId
                  ? lang === "bn"
                    ? "আপডেট, ডাউনলোড ও হায়ার ইনফো সেভ করুন"
                    : "Update, Download PNG & Save Changes"
                  : lang === "bn"
                  ? "পোস্টার জেনারেট, ডাউনলোড ও হায়ার ইনফোতে সেভ করুন"
                  : "Generate, Download PNG & Store to Hire Info"}
              </span>
            </button>

            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={triggerDownloadPng}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-800 transition hover:bg-slate-100 sm:text-sm"
              >
                <Download className="h-4 w-4 text-blue-700" />
                {t.posterPage.downloadPng}
              </button>

              <button
                type="button"
                onClick={() => saveOrUpdateStudentAndPoster(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 sm:text-sm"
              >
                <UserPlus className="h-4 w-4" />
                {editingId
                  ? lang === "bn"
                    ? "শুধু তথ্য আপডেট করুন"
                    : "Update Data Only"
                  : t.posterPage.saveToDirectory}
              </button>
            </div>

            {savedNotice && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3.5 text-xs font-semibold text-blue-950">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                  <span>{savedNotice}</span>
                </div>
                <Link
                  href="/job-holders"
                  className="inline-flex items-center gap-1 font-extrabold text-blue-800 underline"
                >
                  {t.nav.jobHolders}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Admin Data Management Table (Update / Delete Saved Posters & Hire Info) */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">
                {lang === "bn"
                  ? "সংরক্ষিত পোস্টার ও হায়ার ইনফো ম্যানেজ করুন (আপডেট / ডিলিট)"
                  : "Manage Saved Posters & Hire Info (Update / Delete)"}
              </h2>
              <p className="text-xs text-slate-500">
                {lang === "bn"
                  ? `মোট ${jobHolders.length} জন শিক্ষার্থীর তথ্য রয়েছে। অ্যাডমিন যেকোনো তথ্য আপডেট বা ডিলিট করতে পারবেন।`
                  : `Showing ${jobHolders.length} records. Edit any record in the studio or delete it.`}
              </p>
            </div>
            <button
              type="button"
              onClick={resetJobHolders}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              {lang === "bn" ? "ডিফল্ট ডেটা রিসেট" : "Reset Default Samples"}
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobHolders.map((h) => (
              <div
                key={h.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition ${
                  editingId === h.id
                    ? "border-amber-400 bg-amber-50/40"
                    : "border-slate-200 bg-slate-50/70"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={h.posterUrl || h.imageUrl}
                    alt={h.name}
                    className="h-14 w-14 shrink-0 rounded-xl border border-slate-300 object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-extrabold text-slate-900">
                      {h.name}
                    </div>
                    <div className="truncate text-xs font-semibold text-blue-800">
                      {h.designation}
                    </div>
                    <div className="truncate text-xs text-slate-500">
                      {h.organization} • Batch {h.batch}
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-end gap-2 border-t border-slate-200 pt-3">
                  <button
                    type="button"
                    onClick={() => loadStudentForEdit(h)}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-800 px-3 py-1.5 text-xs font-bold text-white hover:bg-blue-900"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                    {lang === "bn" ? "আপডেট" : "Edit"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteHolder(h)}
                    className="inline-flex items-center gap-1 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {lang === "bn" ? "ডিলিট" : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
