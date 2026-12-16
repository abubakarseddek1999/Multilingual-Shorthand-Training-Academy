"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Briefcase,
  Building2,
  Download,
  Edit3,
  Eye,
  Gauge,
  MapPin,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { JobHolder } from "@/types/academy";
import { useLanguage } from "@/context/LanguageContext";
import { useAdminAuth } from "@/context/AdminAuthContext";

const CATEGORY_STYLES: Record<JobHolder["category"], string> = {
  "GOVT JOB": "bg-sky-100 text-sky-900 border-sky-200",
  COURT: "bg-amber-100 text-amber-900 border-amber-200",
  BANK: "bg-indigo-100 text-indigo-900 border-indigo-200",
  CORPORATE: "bg-emerald-100 text-emerald-900 border-emerald-200",
  INTERN: "bg-rose-100 text-rose-900 border-rose-200",
};

interface JobHolderCardProps {
  holder: JobHolder;
  onRemove?: (id: string) => void;
}

export function JobHolderCard({ holder, onRemove }: JobHolderCardProps) {
  const { lang, t } = useLanguage();
  const { isAdmin } = useAdminAuth();
  const [posterModalOpen, setPosterModalOpen] = useState(false);

  const name = lang === "bn" ? holder.nameBn : holder.name;
  const designation = lang === "bn" ? holder.designationBn : holder.designation;
  const organization = lang === "bn" ? holder.organizationBn : holder.organization;
  const location = lang === "bn" ? holder.locationBn : holder.location;

  const downloadStoredPoster = () => {
    if (!holder.posterUrl) return;
    const slug =
      holder.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") || "student";
    const a = document.createElement("a");
    a.href = holder.posterUrl;
    a.download = `${slug}-poster.jpg`;
    a.click();
  };

  return (
    <>
      <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-400 hover:shadow-xl hover:shadow-blue-950/10">
        {/* Top Royal Blue-Sky ribbon + batch medal */}
        <div className="relative h-28 bg-gradient-to-br from-blue-900 via-blue-800 to-sky-700 px-5 pt-4">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, #fde68a 1px, transparent 1px), radial-gradient(circle at 80% 60%, #7dd3fc 1px, transparent 1px)",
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
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950 shadow">
                <Award className="h-3 w-3" />
                {t.jobHoldersPage.batchPrefix} {holder.batch}
              </span>
              {isAdmin && onRemove && (
                <button
                  type="button"
                  onClick={() => onRemove(holder.id)}
                  title={lang === "bn" ? "ডিলিট করুন" : "Delete student"}
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-rose-600 text-white shadow transition hover:bg-rose-700"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Centered Student Photo Card Frame */}
        <div className="relative -mt-14 flex justify-center px-5">
          <div className="relative h-28 w-28 overflow-hidden rounded-2xl border-4 border-white bg-slate-100 shadow-lg ring-2 ring-amber-400/70 transition-transform duration-300 group-hover:scale-105">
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
          <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-blue-700">
            <Briefcase className="h-3.5 w-3.5 shrink-0" />
            <span>{designation}</span>
          </p>

          <div className="mt-4 space-y-2 rounded-xl bg-slate-50 p-3 text-left text-xs text-slate-600 ring-1 ring-slate-200/70">
            <div className="flex items-start gap-2">
              <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-900" />
              <span className="font-semibold text-slate-800">{organization}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              <span>{location}</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="h-3.5 w-3.5 shrink-0 text-amber-600" />
              <span>
                <strong className="text-slate-800">
                  {t.jobHoldersPage.speedLabel}:
                </strong>{" "}
                {holder.shorthandSpeed}
              </span>
            </div>
          </div>

          {/* Stored Poster Banner Preview (visible to everyone!) */}
          {holder.posterUrl && (
            <div className="mt-3 overflow-hidden rounded-xl border border-blue-200 bg-blue-50/60 p-2 text-left">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setPosterModalOpen(true)}
                  className="h-12 w-12 shrink-0 overflow-hidden rounded-lg border border-blue-300"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={holder.posterUrl}
                    alt={`${name} stored poster`}
                    className="h-full w-full object-cover"
                  />
                </button>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-extrabold text-blue-900">
                    {lang === "bn"
                      ? "সংরক্ষিত পোস্টার ব্যানার"
                      : "Saved Poster Banner"}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPosterModalOpen(true)}
                      className="inline-flex items-center gap-1 rounded bg-blue-800 px-2 py-0.5 text-[10px] font-bold text-white hover:bg-blue-900"
                    >
                      <Eye className="h-3 w-3" />
                      {lang === "bn" ? "দেখুন" : "View"}
                    </button>
                    <button
                      type="button"
                      onClick={downloadStoredPoster}
                      className="inline-flex items-center gap-1 rounded bg-amber-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950 hover:bg-amber-300"
                    >
                      <Download className="h-3 w-3" />
                      {lang === "bn" ? "ডাউনলোড" : "Download"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
            <span className="text-[11px] font-medium text-slate-400">
              {holder.placedDate}
            </span>
            {isAdmin ? (
              <Link
                href={`/poster?studentId=${encodeURIComponent(holder.id)}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-900 transition hover:bg-blue-800 hover:text-white"
              >
                <Edit3 className="h-3.5 w-3.5" />
                {lang === "bn" ? "আপডেট / পোস্টার" : "Edit / Poster"}
              </Link>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-700">
                <Sparkles className="h-3 w-3 text-amber-500" />
                {lang === "bn" ? "সফল শিক্ষার্থী" : "Verified Achiever"}
              </span>
            )}
          </div>
        </div>
      </article>

      {/* Poster Lightbox Modal */}
      {posterModalOpen && holder.posterUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setPosterModalOpen(false)}
        >
          <div
            className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-4 text-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <div className="text-sm font-extrabold text-blue-900">
                {name} — {organization}
              </div>
              <button
                type="button"
                onClick={() => setPosterModalOpen(false)}
                className="rounded-lg bg-slate-100 p-1.5 text-slate-700 hover:bg-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={holder.posterUrl}
              alt={`${name} Poster`}
              className="w-full rounded-xl border border-slate-200"
            />
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={downloadStoredPoster}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
              >
                <Download className="h-4 w-4 text-amber-300" />
                {lang === "bn" ? "পোস্টার ডাউনলোড" : "Download Poster"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
