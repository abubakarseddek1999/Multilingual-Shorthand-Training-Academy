"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Award, Filter, Plus, Search, Sparkles, Users } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useJobHolders } from "@/context/JobHoldersContext";
import { JobCategory } from "@/types/academy";
import { JobHolderCard } from "@/components/JobHolderCard";

const CATEGORIES: Array<"ALL" | JobCategory> = [
  "ALL",
  "GOVT JOB",
  "COURT",
  "BANK",
  "CORPORATE",
  "INTERN",
];

export function JobHoldersClient() {
  const { t } = useLanguage();
  const { jobHolders, removeJobHolder, isCustomHolder } = useJobHolders();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"ALL" | JobCategory>(
    "ALL"
  );
  const [selectedBatch, setSelectedBatch] = useState<string>("ALL");

  const batches = useMemo(() => {
    const set = new Set(jobHolders.map((h) => h.batch));
    return Array.from(set).sort((a, b) => Number(b) - Number(a));
  }, [jobHolders]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return jobHolders.filter((h) => {
      if (selectedCategory !== "ALL" && h.category !== selectedCategory) {
        return false;
      }
      if (selectedBatch !== "ALL" && h.batch !== selectedBatch) {
        return false;
      }
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.nameBn.toLowerCase().includes(q) ||
        h.designation.toLowerCase().includes(q) ||
        h.designationBn.toLowerCase().includes(q) ||
        h.organization.toLowerCase().includes(q) ||
        h.organizationBn.toLowerCase().includes(q) ||
        h.location.toLowerCase().includes(q)
      );
    });
  }, [jobHolders, query, selectedCategory, selectedBatch]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("ALL");
    setSelectedBatch("ALL");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Banner */}
      <section className="relative overflow-hidden border-b border-emerald-900/15 bg-gradient-to-br from-emerald-950 via-emerald-900 to-teal-900 py-14 text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.35) 1px, transparent 0)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-400/15 px-3.5 py-1 text-xs font-bold text-amber-300">
              <Award className="h-3.5 w-3.5" />
              <span>{t.jobHoldersPage.eyebrow}</span>
            </div>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
              {t.jobHoldersPage.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-emerald-100/85 sm:text-base">
              {t.jobHoldersPage.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2.5 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 backdrop-blur-sm">
              <Users className="h-5 w-5 text-amber-300" />
              <div>
                <div className="text-xl font-extrabold text-white">
                  {jobHolders.length}
                </div>
                <div className="text-[11px] font-medium text-emerald-100/80">
                  {t.jobHoldersPage.totalCountLabel}
                </div>
              </div>
            </div>

            <Link
              href="/poster"
              className="inline-flex items-center gap-2 rounded-2xl bg-amber-400 px-5 py-3.5 text-sm font-extrabold text-slate-950 shadow-lg transition hover:bg-amber-300"
            >
              <Plus className="h-4 w-4" />
              {t.jobHoldersPage.addStudentBtn}
            </Link>
          </div>
        </div>
      </section>

      {/* Filter Toolbar */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.jobHoldersPage.searchPlaceholder}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pr-4 pl-10 text-sm text-slate-900 outline-none transition focus:border-emerald-600 focus:bg-white focus:ring-2 focus:ring-emerald-600/15"
              />
            </div>

            {/* Batch Select */}
            <div className="flex items-center gap-2.5">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                value={selectedBatch}
                onChange={(e) => setSelectedBatch(e.target.value)}
                aria-label={t.jobHoldersPage.allBatches}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-semibold text-slate-700 outline-none transition focus:border-emerald-600 focus:bg-white"
              >
                <option value="ALL">{t.jobHoldersPage.allBatches}</option>
                {batches.map((b) => (
                  <option key={b} value={b}>
                    {t.jobHoldersPage.batchPrefix} {b}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="mt-4 flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? "bg-emerald-700 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat === "ALL" ? t.jobHoldersPage.allCategories : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Sparkles className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-3 text-base font-semibold text-slate-700">
              {t.jobHoldersPage.emptyState}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-emerald-700 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-800"
            >
              {t.jobHoldersPage.resetFilters}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((holder) => (
              <JobHolderCard
                key={holder.id}
                holder={holder}
                showRemove={isCustomHolder(holder.id)}
                onRemove={removeJobHolder}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
