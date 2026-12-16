"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Lightbulb,
  ListChecks,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { DICTATION_GUIDE_HEADER, DICTATION_TIPS } from "@/data/dictationGuide";

export function DictationGuideSection() {
  const { lang } = useLanguage();
  const header = DICTATION_GUIDE_HEADER[lang];

  // Expand tip 1, 6 (checklist), and 7 (6-step routine) by default or allow expanding any/all
  const [openIndices, setOpenIndices] = useState<number[]>([0, 5, 6]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const expandAll = () => {
    setOpenIndices(DICTATION_TIPS.map((_, idx) => idx));
  };

  const collapseAll = () => {
    setOpenIndices([]);
  };

  return (
    <section
      id="dictation-guide"
      className="border-y border-slate-200 bg-slate-50 py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-800">
              <Lightbulb className="h-3.5 w-3.5 text-amber-600" />
              <span>{header.eyebrow}</span>
            </div>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {header.title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              {header.subtitle}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={expandAll}
              className="rounded-xl border border-emerald-300 bg-white px-3.5 py-2 text-xs font-bold text-emerald-800 transition hover:bg-emerald-50"
            >
              {lang === "bn" ? "সবগুলো খুলুন" : "Expand All"}
            </button>
            <button
              type="button"
              onClick={collapseAll}
              className="rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
            >
              {lang === "bn" ? "সংক্ষিপ্ত করুন" : "Collapse All"}
            </button>
          </div>
        </div>

        {/* 8 Dictation Strategy Cards */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          {DICTATION_TIPS.map((tip, idx) => {
            const isOpen = openIndices.includes(idx);
            const num = lang === "bn" ? tip.numberBn : tip.numberEn;
            const title = lang === "bn" ? tip.titleBn : tip.titleEn;
            const summary = lang === "bn" ? tip.summaryBn : tip.summaryEn;
            const details = lang === "bn" ? tip.detailsBn : tip.detailsEn;
            const checklist = lang === "bn" ? tip.checklistBn : tip.checklistEn;
            const steps = lang === "bn" ? tip.stepsBn : tip.stepsEn;

            return (
              <div
                key={tip.numberEn}
                className={`rounded-2xl border bg-white transition-all ${
                  isOpen
                    ? "border-emerald-300 shadow-md shadow-emerald-950/5"
                    : "border-slate-200 shadow-sm hover:border-emerald-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 p-5 text-left"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-800 text-sm font-extrabold text-amber-300 shadow-sm">
                      {num}
                    </span>
                    <div>
                      <h3 className="text-base font-extrabold text-slate-900 sm:text-lg">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
                        {summary}
                      </p>
                    </div>
                  </div>
                  <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="border-t border-slate-100 px-5 pt-4 pb-5">
                    <div className="space-y-2.5 text-sm leading-relaxed text-slate-700">
                      {details.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>

                    {checklist && (
                      <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-4">
                        <div className="mb-2 flex items-center gap-1.5 text-xs font-extrabold text-emerald-900">
                          <ListChecks className="h-4 w-4 text-emerald-700" />
                          <span>
                            {lang === "bn"
                              ? "অনুশীলন-পরবর্তী ৩টি যাচাই বিষয়"
                              : "3-Point Post-Practice Audit"}
                          </span>
                        </div>
                        <ul className="space-y-1.5">
                          {checklist.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm font-semibold text-emerald-950"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {steps && (
                      <div className="mt-4 grid gap-2 sm:grid-cols-2">
                        {steps.map((st) => (
                          <div
                            key={st.step}
                            className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                          >
                            <div className="text-xs font-extrabold text-emerald-700">
                              {st.step}
                            </div>
                            <p className="mt-0.5 text-xs leading-relaxed font-medium text-slate-700">
                              {st.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Closing Exam Tip Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl bg-gradient-to-r from-emerald-900 to-teal-900 p-6 text-white shadow-lg sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-0.5 h-6 w-6 shrink-0 text-amber-300" />
            <p className="text-sm font-semibold leading-relaxed sm:text-base">
              {header.closingTip}
            </p>
          </div>
          <a
            href="tel:01720489108"
            className="shrink-0 rounded-xl bg-amber-400 px-5 py-3 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300 sm:text-sm"
          >
            {lang === "bn" ? "কল: 01720-489108" : "Call 01720-489108"}
          </a>
        </div>
      </div>
    </section>
  );
}
