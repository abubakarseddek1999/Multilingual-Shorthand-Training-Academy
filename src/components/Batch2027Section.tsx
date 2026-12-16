"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Laptop,
  MessageCircle,
  PlayCircle,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { BATCH_2027_INFO } from "@/data/batch2027";

export function Batch2027Section() {
  const { lang } = useLanguage();
  const info = BATCH_2027_INFO[lang];

  return (
    <section
      id="batch-2027"
      className="border-y border-slate-200 bg-slate-50/70 py-14 text-slate-900 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-blue-900">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>{info.trustBadge}</span>
              <span className="text-blue-600">• {info.regNo}</span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {info.bannerTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {info.bannerSub}
            </p>
          </div>

          <div className="flex w-full flex-wrap items-center gap-3 lg:w-auto">
            <Link
              href="/enroll?courseId=online-regular-2027"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-md transition hover:bg-amber-300 sm:flex-initial"
            >
              <span>{lang === "bn" ? "অনলাইন ভর্তি ফর্ম" : "Enroll Online"}</span>
            </Link>
            <a
              href="https://wa.me/8801720489108"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-800 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-blue-900 sm:flex-initial"
            >
              <MessageCircle className="h-4 w-4 text-amber-300" />
              <span>WhatsApp: {info.whatsappNumber}</span>
            </a>
          </div>
        </div>

        {/* Row 1: Course Facts + Instructor & Certificate */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          {/* Course Key Facts */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2 text-blue-900">
              <Calendar className="h-5 w-5 text-blue-700" />
              <h3 className="text-lg font-extrabold">{info.courseFactsTitle}</h3>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {info.facts.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <div className="text-[11px] font-bold uppercase tracking-wide text-blue-700">
                    {fact.label}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-slate-900">
                    {fact.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Learn & Receive */}
            <div className="mt-6 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 sm:p-5">
              <h4 className="text-sm font-extrabold text-blue-900">
                {info.learnTitle}
              </h4>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {info.learnItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs font-semibold text-slate-800 sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Instructor + Govt Certificate */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Instructor Card */}
            <div className="rounded-3xl border border-amber-200 bg-gradient-to-br from-amber-50/80 via-white to-blue-50/50 p-6 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-blue-800">
                <UserCheck className="h-4 w-4 text-amber-600" />
                <span>{info.instructorTitle}</span>
              </div>
              <div className="mt-3 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border-2 border-amber-400 bg-blue-900 text-xl font-extrabold text-amber-300 shadow">
                  স
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900">
                    {info.instructorName}
                  </h3>
                  <p className="text-sm font-bold text-blue-800">
                    {info.instructorRole}
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    {info.instructorOrg}
                  </p>
                </div>
              </div>
            </div>

            {/* Govt Certificate Card */}
            <div className="flex-1 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2 text-blue-900">
                <Award className="h-5 w-5 text-amber-500" />
                <h3 className="text-lg font-extrabold">{info.certificateTitle}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {info.certificateDesc}
              </p>

              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-extrabold text-blue-800">
                  {info.certificateReqTitle}
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs text-slate-700 sm:text-sm">
                  {info.certificateReqs.map((req, i) => (
                    <li key={req} className="flex items-start gap-2">
                      <span className="font-extrabold text-amber-600">
                        {i + 1})
                      </span>
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Row 2: Training Phases + Special Benefits */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <div className="flex items-center gap-2 text-blue-900">
              <Clock className="h-5 w-5 text-blue-700" />
              <h3 className="text-lg font-extrabold">{info.phasesTitle}</h3>
            </div>
            <div className="mt-4 space-y-3">
              {info.phases.map((p, idx) => (
                <div
                  key={p.phase}
                  className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-3.5"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-blue-800 text-xs font-extrabold text-amber-300">
                    {idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-blue-900">
                      {p.phase}
                    </div>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {p.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2 text-blue-900">
              <Laptop className="h-5 w-5 text-blue-700" />
              <h3 className="text-lg font-extrabold">{info.benefitsTitle}</h3>
            </div>
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {info.benefits.map((b) => (
                <div
                  key={b}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-800 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Row 3: Demo Videos + Payment & Admission Rules */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Demo Links */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-5">
            <div className="flex items-center gap-2 text-blue-900">
              <PlayCircle className="h-5 w-5 text-blue-700" />
              <h3 className="text-lg font-extrabold">{info.demoTitle}</h3>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              {info.demoNote}
            </p>
            <div className="mt-4 space-y-2.5">
              {info.demoLinks.map((demo) => (
                <a
                  key={demo.url}
                  href={demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-4 py-3 text-xs font-bold text-blue-900 transition hover:bg-blue-100 sm:text-sm"
                >
                  <span className="flex items-center gap-2">
                    <PlayCircle className="h-4 w-4 shrink-0 text-blue-700" />
                    {demo.label}
                  </span>
                  <ExternalLink className="h-4 w-4 shrink-0 text-blue-600" />
                </a>
              ))}
            </div>
          </div>

          {/* Payment & Admission Steps */}
          <div className="rounded-3xl border border-blue-200 bg-white p-6 shadow-sm lg:col-span-7">
            <div className="flex items-center gap-2 text-blue-900">
              <CreditCard className="h-5 w-5 text-amber-600" />
              <h3 className="text-lg font-extrabold">{info.paymentTitle}</h3>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-pink-200 bg-pink-50 p-3.5">
                <div className="text-[11px] font-bold text-pink-800">
                  {info.bkashLabel}
                </div>
                <div className="mt-1 text-base font-extrabold text-pink-950">
                  {info.bkashNumber}
                </div>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-3.5">
                <div className="text-[11px] font-bold text-orange-800">
                  {info.nagadLabel}
                </div>
                <div className="mt-1 text-base font-extrabold text-orange-950">
                  {info.nagadNumber}
                </div>
              </div>
              <a
                href="https://wa.me/8801720489108"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3.5 transition hover:bg-emerald-100"
              >
                <div className="text-[11px] font-bold text-emerald-800">
                  {info.whatsappLabel}
                </div>
                <div className="mt-1 text-base font-extrabold text-emerald-950">
                  {info.whatsappNumber}
                </div>
              </a>
            </div>

            <ol className="mt-4 space-y-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
              {info.admissionSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-800 text-[11px] font-extrabold text-amber-300">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-semibold text-amber-950">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <span>{info.urgencyQuote}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
