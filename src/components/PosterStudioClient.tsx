"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  ImagePlus,
  RotateCcw,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useJobHolders } from "@/context/JobHoldersContext";
import { renderPosterToCanvas } from "@/lib/posterRenderer";
import { JobCategory, JobHolder, PosterConfig } from "@/types/academy";

const DEFAULT_CONFIG: PosterConfig = {
  topBadge: "GOVT JOB",
  showCursor: true,
  brandTop: "Shorthand",
  brandBottom: "Academy",
  congratsText: "CONGRATS",
  subtitle: "for successfully getting a job",
  bannerLine1: "MULTILINGUAL SHORTHAND ACADEMY",
  bannerLine2: "STENOGRAPHER STUDENT GOT HIRED",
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
      brandTop: "Shorthand",
      brandBottom: "Academy",
      congratsText: "CONGRATS",
      subtitle: "for successfully getting an internship",
      bannerLine1: "BAIUST • SHORTHAND",
      bannerLine2: "ACADEMY STUDENT GOT HIRED",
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
      brandTop: "Shorthand",
      brandBottom: "Academy",
      congratsText: "CONGRATS",
      subtitle: "for successfully getting a govt. job",
      bannerLine1: "85 BN / 105 EN WPM • BANGLA & ENGLISH",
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
    label: "High Court PA",
    config: {
      topBadge: "HIGH COURT",
      showCursor: true,
      brandTop: "Shorthand",
      brandBottom: "Academy",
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
      theme: "golden-court",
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

export function PosterStudioClient() {
  const searchParams = useSearchParams();
  const studentIdParam = searchParams.get("studentId");
  return <PosterStudioInner key={studentIdParam ?? "default"} studentIdParam={studentIdParam} />;
}

function PosterStudioInner({ studentIdParam }: { studentIdParam: string | null }) {
  const { t } = useLanguage();
  const { jobHolders, addJobHolder } = useJobHolders();

  const [config, setConfig] = useState<PosterConfig>(() => {
    if (!studentIdParam) return DEFAULT_CONFIG;
    const match = jobHolders.find((h) => h.id === studentIdParam);
    return match ? buildConfigFromStudent(match) : DEFAULT_CONFIG;
  });
  const [savedNotice, setSavedNotice] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const loadedImageRef = useRef<HTMLImageElement | null>(null);

  // Load image and redraw canvas whenever config changes
  useEffect(() => {
    let active = true;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (!active) return;
      loadedImageRef.current = img;
      if (canvasRef.current) {
        renderPosterToCanvas(canvasRef.current, config, img);
      }
    };
    img.onerror = () => {
      if (!active) return;
      loadedImageRef.current = null;
      if (canvasRef.current) {
        renderPosterToCanvas(canvasRef.current, config, null);
      }
    };
    img.src = config.studentImageUrl;

    // Also render immediately with whatever image is cached if URL unchanged
    if (canvasRef.current) {
      renderPosterToCanvas(canvasRef.current, config, loadedImageRef.current);
    }

    return () => {
      active = false;
    };
  }, [config]);

  const updateField = <K extends keyof PosterConfig>(
    key: K,
    value: PosterConfig[K]
  ) => {
    setSavedNotice(false);
    setConfig((prev) => ({ ...prev, [key]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setConfig((prev) => ({
          ...prev,
          studentImageUrl: reader.result as string,
          imageZoom: 1,
          imageOffsetX: 0,
          imageOffsetY: 0,
        }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    renderPosterToCanvas(canvas, config, loadedImageRef.current);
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
  };

  const handleSaveToJobHolders = () => {
    addJobHolder({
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
      placedDate: new Date().toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      }),
    });
    setSavedNotice(true);
  };

  const handleSelectExistingStudent = (id: string) => {
    const found = jobHolders.find((h) => h.id === id);
    if (!found) return;
    setSavedNotice(false);
    setConfig((prev) => ({
      ...prev,
      topBadge: found.category,
      subtitle:
        found.category === "INTERN"
          ? "for successfully getting an internship"
          : "for successfully getting a job",
      bannerLine1: `${found.shorthandSpeed} • ${found.instituteOrDept}`,
      bannerLine2: "SHORTHAND ACADEMY STUDENT GOT HIRED",
      studentName: found.name,
      designation: found.designation,
      organization: found.organization,
      location: found.location,
      batchNumber: found.batch,
      studentImageUrl: found.imageUrl,
      category: found.category,
      shorthandSpeed: found.shorthandSpeed,
      imageZoom: 1,
      imageOffsetX: 0,
      imageOffsetY: 0,
    }));
  };

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Studio Header */}
      <section className="border-b border-emerald-950/10 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-900 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-400/15 px-3 py-1 text-xs font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{t.posterPage.eyebrow}</span>
            </div>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              {t.posterPage.title}
            </h1>
            <p className="mt-2 text-sm text-emerald-100/85">
              {t.posterPage.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/job-holders"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-white/20"
            >
              {t.nav.jobHolders}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Editor + Live Preview */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Controls Panel */}
        <div className="space-y-6 lg:col-span-6">
          {/* Quick Presets & Load Existing Student */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
              1. Quick Templates &amp; Student Loader
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {QUICK_PRESETS.map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSavedNotice(false);
                    setConfig((prev) => ({ ...prev, ...preset.config }));
                  }}
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-700 hover:text-white"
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
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value) {
                    handleSelectExistingStudent(e.target.value);
                  }
                }}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-slate-800 outline-none focus:border-emerald-600"
              >
                <option value="" disabled>
                  Select a student from Job Holders...
                </option>
                {jobHolders.map((h) => (
                  <option key={h.id} value={h.id}>
                    {h.name} — {h.organization} (Batch {h.batch})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Student Photo Upload & Framing */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
                2. Student Photo &amp; Framing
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
                className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Reset Framing
              </button>
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-emerald-800">
                <ImagePlus className="h-4 w-4" />
                Upload Student Photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>

              <div className="flex items-center gap-1.5">
                {SAMPLE_PHOTOS.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    onClick={() => updateField("studentImageUrl", src)}
                    title={`Sample portrait ${idx + 1}`}
                    className={`h-9 w-9 overflow-hidden rounded-lg border-2 transition ${
                      config.studentImageUrl === src
                        ? "border-emerald-600 ring-2 ring-emerald-500/30"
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
                  className="mt-1 w-full accent-emerald-700"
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
                  className="mt-1 w-full accent-emerald-700"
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
                  className="mt-1 w-full accent-emerald-700"
                />
              </div>
            </div>
          </div>

          {/* Poster Content Fields */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
              3. Poster Text &amp; Student Details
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Job Category (for Directory)
                </label>
                <select
                  value={config.category}
                  onChange={(e) =>
                    updateField("category", e.target.value as JobCategory)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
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
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-600">
                  Shorthand Speed (Directory)
                </label>
                <input
                  type="text"
                  value={config.shorthandSpeed}
                  onChange={(e) =>
                    updateField("shorthandSpeed", e.target.value)
                  }
                  className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-emerald-600"
                />
              </div>
            </div>
          </div>

          {/* Theme & Decorative Layers */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-800">
              4. Poster Theme &amp; Elements
            </h2>

            <div className="mt-3 flex flex-wrap gap-2">
              {(
                [
                  { id: "victory-emerald", label: "Victory Emerald (Demo)" },
                  { id: "royal-navy", label: "Royal Navy" },
                  { id: "golden-court", label: "Golden Court" },
                ] as const
              ).map((th) => (
                <button
                  key={th.id}
                  type="button"
                  onClick={() => updateField("theme", th.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    config.theme === th.id
                      ? "bg-slate-900 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {th.label}
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {(
                [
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
                    className="h-4 w-4 accent-emerald-700"
                  />
                  <span>{toggle.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Canvas Live Preview + Export Actions */}
        <div className="lg:col-span-6">
          <div className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Live 1080 × 1080 Poster Preview
              </span>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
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

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadPng}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-emerald-800"
              >
                <Download className="h-4 w-4" />
                {t.posterPage.downloadPng}
              </button>

              <button
                type="button"
                onClick={handleSaveToJobHolders}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-sm transition hover:bg-amber-300"
              >
                <UserPlus className="h-4 w-4" />
                {t.posterPage.saveToDirectory}
              </button>
            </div>

            {savedNotice && (
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-xs font-semibold text-emerald-900">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{t.posterPage.savedToast}</span>
                </div>
                <Link
                  href="/job-holders"
                  className="inline-flex items-center gap-1 font-extrabold text-emerald-700 underline"
                >
                  {t.nav.jobHolders}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
