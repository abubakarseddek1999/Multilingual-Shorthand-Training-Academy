"use client";

import React from "react";
import {
  BookOpen,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  GraduationCap,
  Layers,
  PhoneCall,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { ADMISSION_RESOURCES } from "@/data/dictationGuide";

const RESOURCE_ICONS = [FileText, BookOpen, FileSpreadsheet, Layers];

export function AdmissionPackSection() {
  const { lang } = useLanguage();
  const pack = ADMISSION_RESOURCES[lang];

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-3xl border border-indigo-900/15 bg-gradient-to-br from-sky-50 via-white to-amber-50/70 p-6 shadow-sm sm:p-10">
        {/* Target Audience Callout */}
        <div className="flex flex-col justify-between gap-6 border-b border-indigo-900/10 pb-8 lg:flex-row lg:items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3.5 py-1 text-xs font-extrabold text-[#160d54]">
              <GraduationCap className="h-4 w-4 text-sky-600" />
              <span>{pack.targetAudienceTitle}</span>
            </div>
            <p className="mt-3 text-base font-bold leading-relaxed text-slate-900 sm:text-lg">
              {pack.targetAudienceText}
            </p>
          </div>

          <a
            href={pack.phoneHref}
            className="inline-flex shrink-0 items-center gap-3 rounded-2xl bg-[#0e073a] px-5 py-4 text-white shadow-lg shadow-indigo-950/20 transition hover:bg-[#170f54]"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400 text-[#0e073a]">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div className="text-left">
              <div className="text-[11px] font-semibold text-sky-200">
                {pack.phoneLabel}
              </div>
              <div className="text-lg font-extrabold tracking-wide text-amber-300">
                {pack.phoneDisplay}
              </div>
            </div>
          </a>
        </div>

        {/* Included Resources Grid */}
        <div className="mt-8">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-sky-700">
                {pack.eyebrow}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {pack.title}
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-900 ring-1 ring-amber-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-sky-700" />
              {pack.subtitle}
            </p>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {pack.items.map((item, idx) => {
              const Icon = RESOURCE_ICONS[idx % RESOURCE_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-indigo-900/10 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-400 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0e073a] text-amber-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-extrabold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
