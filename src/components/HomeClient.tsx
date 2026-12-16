"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Gauge,
  Headphones,
  Languages,
  MapPin,
  MonitorCheck,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useJobHolders } from "@/context/JobHoldersContext";
import { COURSES } from "@/data/courses";
import { JobHolderCard } from "@/components/JobHolderCard";
import { AdmissionPackSection } from "@/components/AdmissionPackSection";
import { Batch2027Section } from "@/components/Batch2027Section";
import { DictationGuideSection } from "@/components/DictationGuideSection";

const FEATURE_ICONS = [Languages, Headphones, MonitorCheck, Users];

const ACCENT_CLASSES = {
  indigo: {
    badge: "bg-blue-50 text-blue-900 border-blue-200",
    ring: "hover:border-blue-400",
    btn: "bg-blue-800 hover:bg-blue-900 text-white",
  },
  sky: {
    badge: "bg-sky-50 text-sky-900 border-sky-200",
    ring: "hover:border-sky-400",
    btn: "bg-sky-700 hover:bg-sky-800 text-white",
  },
  amber: {
    badge: "bg-amber-50 text-amber-900 border-amber-200",
    ring: "hover:border-amber-400",
    btn: "bg-amber-400 hover:bg-amber-300 text-slate-950",
  },
  emerald: {
    badge: "bg-emerald-50 text-emerald-900 border-emerald-200",
    ring: "hover:border-emerald-400",
    btn: "bg-emerald-700 hover:bg-emerald-800 text-white",
  },
} as const;

export function HomeClient() {
  const { lang, t } = useLanguage();
  const { jobHolders } = useJobHolders();

  const [selectedSpeed, setSelectedSpeed] = useState<"60" | "80" | "100" | "120">("100");
  const [formName, setFormName] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCourse, setFormCourse] = useState(COURSES[0].id);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const featured = jobHolders.slice(0, 3);

  const handleApplyCourse = (courseId: string) => {
    setFormCourse(courseId);
    setFormSubmitted(false);
    const el = document.getElementById("admission");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPhone.trim()) return;
    setFormSubmitted(true);
    setFormName("");
    setFormPhone("");
  };

  const speedPreviewText: Record<"60" | "80" | "100" | "120", string> = {
    "60":
      lang === "bn"
        ? "ফাউন্ডেশন: মৌলিক ব্যঞ্জনবর্ণ ও স্বরচিহ্ন সংযোগ (৬০ শব্দ/মিনিট)"
        : "Foundation: Clean phonetic strokes & vowel placement (60 WPM)",
    "80":
      lang === "bn"
        ? "সচিবালয় স্ট্যান্ডার্ড: বাংলা সাঁটলিপি ও দাপ্তরিক নোট (৮০ শব্দ/মিনিট)"
        : "Ministry Grade: Bilingual dictation & official noting (80 WPM)",
    "100":
      lang === "bn"
        ? "হাইকোর্ট ও পিএসসি: দ্রুত ফ্রেজোগ্রাফি ও নির্ভুল টাইপিং (১০০ শব্দ/মিনিট)"
        : "PSC & High Court: Legal phraseography & live transcript (100 WPM)",
    "120":
      lang === "bn"
        ? "মাস্টার লেভেল: সংসদীয় ও জেলা জজ আদালত রিপোর্টিং (১২০ শব্দ/মিনিট)"
        : "Master Tier: Parliamentary & District Judge Court reporting (120 WPM)",
  };

  return (
    <div className="flex flex-col bg-white text-slate-900">
      {/* RESPONSIVE BANNER PHOTO (banner.jpg) + WHITE THEME HERO */}
      <section className="bg-gradient-to-b from-blue-50/60 via-white to-white">
        {/* Full-Width Responsive Academy Banner Photo */}
        <div className="mx-auto max-w-7xl px-3 pt-4 sm:px-6 sm:pt-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg sm:rounded-3xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/banner.jpg"
              alt="Multilingual Shorthand Training Academy — Govt. Reg: No. 3391, R.C No. 401"
              className="block h-auto w-full object-cover"
            />
          </div>
        </div>

        {/* Main White-Theme Hero Grid */}
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1.5 text-xs font-bold tracking-wide text-blue-900">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{t.hero.badge}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.16] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {t.hero.titleStart}{" "}
              <span className="text-blue-800">{t.hero.titleHighlight}</span>{" "}
              {t.hero.titleEnd}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-lg">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#batch-2027"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-blue-900"
              >
                {t.hero.ctaPrimary}
                <ArrowRight className="h-4 w-4 text-amber-300" />
              </a>

              <Link
                href="/job-holders"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-sm font-bold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                <Award className="h-4 w-4 text-amber-500" />
                {t.hero.ctaSecondary}
              </Link>

              <Link
                href="/poster"
                className="inline-flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-5 py-3.5 text-sm font-bold text-amber-900 transition hover:bg-amber-100"
              >
                <Sparkles className="h-4 w-4 text-amber-600" />
                {t.hero.ctaPoster}
              </Link>
            </div>
          </div>

          {/* Interactive Hero Lab Preview Card (White / Clean Slate) */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/70 sm:p-6">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-900 ring-1 ring-blue-200">
                  <Gauge className="h-3.5 w-3.5 text-amber-500" />
                  Dictation Speed Lab
                </span>
                <span className="text-xs font-bold text-amber-600">
                  BN • EN • Multilingual
                </span>
              </div>

              {/* Stylized Shorthand Stroke Illustration */}
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-blue-800">
                  <span>PITMAN / BANGLA STROKE PREVIEW</span>
                  <span className="font-bold">{selectedSpeed} WPM</span>
                </div>
                <svg
                  viewBox="0 0 360 72"
                  className="mt-2 h-16 w-full"
                  aria-hidden="true"
                >
                  <line
                    x1="8"
                    y1="44"
                    x2="352"
                    y2="44"
                    stroke="rgba(15,23,42,0.12)"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M18 46 Q 42 18, 66 44 T 114 38 C 134 22, 146 58, 174 34 Q 198 16, 224 44 T 274 30 C 296 18, 314 54, 342 28"
                    fill="none"
                    stroke="url(#strokeGradLight)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="66" cy="24" r="2.5" fill="#d97706" />
                  <circle cx="174" cy="20" r="2.5" fill="#1d4ed8" />
                  <circle cx="274" cy="18" r="2.5" fill="#d97706" />
                  <defs>
                    <linearGradient id="strokeGradLight" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#1d4ed8" />
                      <stop offset="50%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#0284c7" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="mt-2 flex flex-wrap gap-1.5">
                  {(["60", "80", "100", "120"] as const).map((wpm) => (
                    <button
                      key={wpm}
                      type="button"
                      onClick={() => setSelectedSpeed(wpm)}
                      className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                        selectedSpeed === wpm
                          ? "bg-blue-800 text-white shadow-sm"
                          : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100"
                      }`}
                    >
                      {wpm} WPM
                    </button>
                  ))}
                </div>
                <p className="mt-2.5 text-xs font-medium text-slate-600">
                  {speedPreviewText[selectedSpeed]}
                </p>
              </div>

              {/* Mini Placed Spotlight */}
              {featured[0] && (
                <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={featured[0].imageUrl}
                    alt={featured[0].name}
                    className="h-14 w-14 rounded-xl border-2 border-amber-400 object-cover object-top"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="rounded bg-blue-800 px-1.5 py-0.5 text-[10px] font-extrabold text-amber-300">
                        {featured[0].category}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        Batch {featured[0].batch}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-bold text-slate-900">
                      {lang === "bn" ? featured[0].nameBn : featured[0].name}
                    </p>
                    <p className="truncate text-xs text-slate-600">
                      {lang === "bn"
                        ? featured[0].organizationBn
                        : featured[0].organization}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Stats Strip (Clean White / Light Blue) */}
        <div className="border-t border-slate-200 bg-blue-50/60">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-6 sm:px-6 md:grid-cols-4 lg:px-8">
            {[
              { val: t.hero.stat1Value, label: t.hero.stat1Label },
              { val: t.hero.stat2Value, label: t.hero.stat2Label },
              { val: t.hero.stat3Value, label: t.hero.stat3Label },
              { val: t.hero.stat4Value, label: t.hero.stat4Label },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <div className="text-2xl font-extrabold text-blue-900 sm:text-3xl">
                  {stat.val}
                </div>
                <div className="mt-0.5 text-xs font-semibold text-slate-600 sm:text-sm">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JANUARY-JUNE 2027 ONLINE BATCH DETAILS, INSTRUCTOR, CERTIFICATE & PAYMENT */}
      <Batch2027Section />

      {/* ADMISSION RESOURCES PACK ("ভর্তির সঙ্গে যা যা পাচ্ছেন") */}
      <AdmissionPackSection />

      {/* FEATURES SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
            {t.features.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.features.title}
          </h2>
          <p className="mt-3 text-base text-slate-600">{t.features.subtitle}</p>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.features.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx % FEATURE_ICONS.length];
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800 ring-1 ring-blue-200">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* COURSES SECTION */}
      <section id="courses" className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
              {t.coursesSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.coursesSection.title}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              {t.coursesSection.subtitle}
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {COURSES.map((course) => {
              const accent = ACCENT_CLASSES[course.accent];
              const highlights =
                lang === "bn" ? course.highlightsBn : course.highlights;

              return (
                <div
                  key={course.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:bg-white hover:shadow-lg ${accent.ring}`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${accent.badge}`}
                      >
                        {lang === "bn" ? course.badgeBn : course.badge}
                      </span>
                      <span className="text-base font-extrabold text-blue-900 sm:text-lg">
                        {lang === "bn" ? course.feeBn : course.fee}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-extrabold text-slate-900">
                      {lang === "bn" ? course.titleBn : course.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {lang === "bn" ? course.subtitleBn : course.subtitle}
                    </p>

                    <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-white p-3.5 ring-1 ring-slate-200/80">
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-400">
                          {t.coursesSection.durationLabel}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-xs font-bold text-slate-800">
                          <Clock className="h-3.5 w-3.5 shrink-0 text-blue-700" />
                          <span className="truncate">
                            {lang === "bn" ? course.durationBn : course.duration}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-400">
                          {t.coursesSection.speedLabel}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-xs font-bold text-slate-800">
                          <Gauge className="h-3.5 w-3.5 shrink-0 text-amber-600" />
                          <span className="truncate">
                            {lang === "bn"
                              ? course.targetSpeedBn
                              : course.targetSpeed}
                          </span>
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-semibold uppercase text-slate-400">
                          {t.coursesSection.scheduleLabel}
                        </div>
                        <div className="mt-0.5 flex items-center gap-1 text-xs font-bold text-slate-800">
                          <BookOpenCheck className="h-3.5 w-3.5 shrink-0 text-blue-900" />
                          <span className="truncate">
                            {lang === "bn" ? course.scheduleBn : course.schedule}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ul className="mt-5 space-y-2">
                      {highlights.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-sm text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleApplyCourse(course.id)}
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition ${accent.btn}`}
                    >
                      {t.coursesSection.enrollAction}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SPEED PROGRESSION ROADMAP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
            {t.roadmap.eyebrow}
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {t.roadmap.title}
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.roadmap.steps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blue-900 text-sm font-extrabold text-amber-300">
                {item.step}
              </span>
              <h3 className="mt-4 text-base font-extrabold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* DICTATION STRATEGIES & DAILY PRACTICE GUIDE */}
      <DictationGuideSection />

      {/* FEATURED JOB HOLDERS PREVIEW */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-700">
                {t.featuredHolders.eyebrow}
              </p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {t.featuredHolders.title}
              </h2>
              <p className="mt-3 text-base text-slate-600">
                {t.featuredHolders.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/job-holders"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-blue-900"
              >
                {t.featuredHolders.viewAll}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/poster"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-50"
              >
                <Sparkles className="h-4 w-4 text-amber-500" />
                {t.featuredHolders.makePoster}
              </Link>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((holder) => (
              <JobHolderCard key={holder.id} holder={holder} />
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION & CONTACT SECTION (CLEAN WHITE / BLUE ACCENT) */}
      <section id="admission" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl border border-blue-200 bg-gradient-to-br from-blue-50 via-white to-amber-50/60 shadow-lg">
          <div className="grid gap-10 p-6 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-900 ring-1 ring-blue-200">
                {t.admission.eyebrow}
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                {t.admission.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {t.admission.subtitle}
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-800 text-amber-300">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-800">
                      {t.admission.phoneTitle}
                    </div>
                    <a
                      href="tel:01720489108"
                      className="text-base font-extrabold text-blue-900 hover:underline"
                    >
                      {t.admission.phoneVal}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-800 text-amber-300">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-800">
                      {t.admission.hoursTitle}
                    </div>
                    <div className="text-sm text-slate-700">
                      {lang === "bn"
                        ? "Zoom লাইভ: সোম, মঙ্গল ও বুধ রাত ৯:১৫ টা"
                        : "Zoom Live: Mon, Tue & Wed at 9:15 PM"}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-800 text-amber-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-blue-800">
                      {t.admission.campusTitle}
                    </div>
                    <div className="text-sm text-slate-700">
                      {t.admission.campusAddr}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm sm:p-8"
              >
                <div className="space-y-4">
                  <div>
                    <label
                      htmlFor="admission-name"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      {t.admission.formName}
                    </label>
                    <input
                      id="admission-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="e.g. Md. Rakibul Hasan"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admission-phone"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      {t.admission.formPhone}
                    </label>
                    <input
                      id="admission-phone"
                      type="tel"
                      required
                      value={formPhone}
                      onChange={(e) => setFormPhone(e.target.value)}
                      placeholder="017XX-XXXXXX"
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="admission-course"
                      className="block text-xs font-bold uppercase tracking-wide text-slate-600"
                    >
                      {t.admission.formCourse}
                    </label>
                    <select
                      id="admission-course"
                      value={formCourse}
                      onChange={(e) => setFormCourse(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
                    >
                      {COURSES.map((c) => (
                        <option key={c.id} value={c.id}>
                          {lang === "bn" ? c.titleBn : c.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-900"
                  >
                    {t.admission.formSubmit}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {formSubmitted && (
                    <div className="flex items-center gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-xs font-semibold text-blue-900">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-blue-700" />
                      <span>{t.admission.formSuccess}</span>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
