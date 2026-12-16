"use client";

import React from "react";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Building2,
  Gauge,
  MapPin,
  Sparkles,
  Trash2,
} from "lucide-react";
import { JobHolder } from "@/types/academy";
import { useLanguage } from "@/context/LanguageContext";

const CATEGORY_STYLES: Record<JobHolder["category"], string> = {
  "GOVT JOB": "bg-emerald-100 text-emerald-800 border-emerald-200",
  COURT: "bg-amber-100 text-amber-800 border-amber-200",
  BANK: "bg-sky-100 text-sky-800 border-sky-200",
  CORPORATE: "bg-indigo-100 text-indigo-800 border-indigo-200",
  INTERN: "bg-rose-100 text-rose-800 border-rose-200",
};

interface JobHolderCardProps {
  holder: JobHolder;
  onRemove?: (id: string) => void;
  showRemove?: boolean;
}

export function JobHolderCard({
  holder,
  onRemove,
  showRemove = false,
}: JobHolderCardProps) {
  const { lang, t } = useLanguage();

  const name = lang === "bn" ? holder.nameBn : holder.name;
  const designation = lang === "bn" ? holder.designationBn : holder.designation;
  const organization = lang === "bn" ? holder.organizationBn : holder.organization;
  const location = lang === "bn" ? holder.locationBn : holder.location;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl hover:shadow-emerald-950/10">
      {/* Top gradient ribbon + batch medal */}
      <div className="relative h-28 bg-gradient-to-br from-emerald-900 via-emerald-700 to-teal-700 px-5 pt-4">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #fde68a 1px, transparent 1px), radial-gradient(circle at 80% 60%, #a7f3d0 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
        <div className="relative flex items-start justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-bold tracking-wide shadow-sm ${
              CATEGORY_STYLES[holder.category]
            }`}
          >
            {holder.category}
          </span>

          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-amber-950 shadow">
              <Award className="h-3 w-3" />
              {t.jobHoldersPage.batchPrefix} {holder.batch}
            </span>
            {showRemove && onRemove && (
              <button
                type="button"
                onClick={() => onRemove(holder.id)}
                title="Remove custom student"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-rose-600"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Centered Student Photo Card Frame */}
      <div className="relative -mt-14 flex justify-center px-5">
        <div className="relative h-28 w-28 overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-lg ring-2 ring-emerald-500/40 transition-transform duration-300 group-hover:scale-105">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={holder.imageUrl}
            alt={name}
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Student Details */}
      <div className="flex flex-1 flex-col px-5 pt-4 pb-5 text-center">
        <h3 className="text-lg font-extrabold tracking-tight text-slate-900">
          {name}
        </h3>
        <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-emerald-700">
          <Briefcase className="h-3.5 w-3.5 shrink-0" />
          <span>{designation}</span>
        </p>

        <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-left text-xs text-slate-600 ring-1 ring-slate-200/70">
          <div className="flex items-start gap-2">
            <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700" />
            <span className="font-semibold text-slate-800">{organization}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Gauge className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span>
              <strong className="text-slate-800">{t.jobHoldersPage.speedLabel}:</strong>{" "}
              {holder.shorthandSpeed}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <span className="text-[11px] font-medium text-slate-400">
            {holder.placedDate}
          </span>
          <Link
            href={`/poster?studentId=${encodeURIComponent(holder.id)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 transition hover:bg-emerald-700 hover:text-white"
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t.jobHoldersPage.makePosterBtn}
          </Link>
        </div>
      </div>
    </article>
  );
}
