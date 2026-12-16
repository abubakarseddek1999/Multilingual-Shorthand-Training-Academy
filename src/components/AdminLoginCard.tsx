"use client";

import React, { useState } from "react";
import { Eye, EyeOff, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import {
  DEFAULT_ADMIN_EMAIL,
  DEFAULT_ADMIN_PASSWORD,
  useAdminAuth,
} from "@/context/AdminAuthContext";
import { useLanguage } from "@/context/LanguageContext";

export function AdminLoginCard() {
  const { lang } = useLanguage();
  const { login } = useAdminAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(
        lang === "bn"
          ? "ইমেইল বা পাসওয়ার্ড সঠিক নয়।"
          : res.error || "Invalid credentials."
      );
    } else {
      setError(null);
    }
  };

  const fillDefaults = () => {
    setEmail(DEFAULT_ADMIN_EMAIL);
    setPassword(DEFAULT_ADMIN_PASSWORD);
    setError(null);
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12 sm:py-16">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl">
        <div className="border-b border-slate-200 bg-gradient-to-r from-blue-50 via-white to-amber-50 p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-800 text-amber-300 shadow-md">
            <Lock className="h-6 w-6" />
          </div>
          <h1 className="mt-4 text-2xl font-extrabold text-slate-900">
            {lang === "bn" ? "অ্যাডমিন লগইন প্রয়োজন" : "Admin Login Required"}
          </h1>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            {lang === "bn"
              ? "পোস্টার তৈরি, আপডেট ও ডিলিট শুধুমাত্র অ্যাডমিন করতে পারবেন।"
              : "Only the Academy Admin can create, update, or delete posters and hire info."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-xs font-bold uppercase tracking-wide text-slate-600"
            >
              {lang === "bn" ? "অ্যাডমিন ইমেইল" : "Admin Email"}
            </label>
            <div className="relative mt-1.5">
              <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={DEFAULT_ADMIN_EMAIL}
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-xs font-bold uppercase tracking-wide text-slate-600"
            >
              {lang === "bn" ? "পাসওয়ার্ড" : "Password"}
            </label>
            <div className="relative mt-1.5">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="admin-password"
                type={showPass ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-300 py-2.5 pr-10 pl-10 text-sm outline-none transition focus:border-blue-700 focus:ring-2 focus:ring-blue-700/15"
              />
              <button
                type="button"
                onClick={() => setShowPass((p) => !p)}
                className="absolute top-1/2 right-3 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Toggle password visibility"
              >
                {showPass ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-semibold text-rose-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-800 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-blue-900"
          >
            {lang === "bn" ? "অ্যাডমিন লগইন করুন" : "Sign In as Admin"}
          </button>

          {/* Default Credentials Box */}
          <div className="rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-extrabold text-blue-900">
                <ShieldCheck className="h-4 w-4 text-amber-600" />
                {lang === "bn"
                  ? "ডিফল্ট অ্যাডমিন তথ্য"
                  : "Default Admin Credentials"}
              </span>
              <button
                type="button"
                onClick={fillDefaults}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-blue-800 ring-1 ring-blue-200 transition hover:bg-blue-100"
              >
                {lang === "bn" ? "অটো-ফিল করুন" : "Auto-fill"}
              </button>
            </div>
            <div className="mt-2 space-y-1 font-mono text-[11px] text-slate-700">
              <div>
                Email: <strong className="text-slate-900">{DEFAULT_ADMIN_EMAIL}</strong>
              </div>
              <div>
                Password: <strong className="text-slate-900">{DEFAULT_ADMIN_PASSWORD}</strong>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
