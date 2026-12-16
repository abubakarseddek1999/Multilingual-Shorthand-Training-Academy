"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Globe,
  GraduationCap,
  Lock,
  Menu,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAdminAuth } from "@/context/AdminAuthContext";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const { isAdmin } = useAdminAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    {
      href: "/enroll",
      label: lang === "bn" ? "কোর্সে ভর্তি" : "Enroll",
      icon: UserPlus,
    },
    {
      href: "/student",
      label: lang === "bn" ? "ক্লাস ও শিট" : "Student Portal",
      icon: GraduationCap,
    },
    { href: "/job-holders", label: t.nav.jobHolders, icon: Award },
    {
      href: "/admin",
      label: lang === "bn" ? "অ্যাডমিন" : "Admin",
      icon: isAdmin ? ShieldCheck : Lock,
    },
    {
      href: "/poster",
      label: isAdmin
        ? t.nav.posterStudio
        : lang === "bn"
        ? "পোস্টার"
        : "Poster",
      icon: isAdmin ? Sparkles : Lock,
    },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 text-slate-900 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-3 py-2.5 sm:px-6 lg:px-8">
        {/* Brand with Official Academy Logo */}
        <Link href="/" className="flex min-w-0 items-center gap-2.5 group">
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-blue-200 bg-white shadow-sm transition-transform group-hover:scale-105 sm:h-11 sm:w-11">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/academy-logo.jpg"
              alt="Multilingual Shorthand Training Academy Logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-xs font-extrabold tracking-tight text-blue-900 sm:text-sm md:text-base">
              {t.brandName}
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-amber-600 sm:text-[11px]">
              <span className="truncate">{t.brandSub}</span>
              <span className="hidden text-slate-400 lg:inline">
                • Reg: 3391, R.C: 401
              </span>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors lg:text-sm ${
                  active
                    ? "bg-blue-50 text-blue-800 ring-1 ring-blue-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {Icon && <Icon className="h-3.5 w-3.5 text-amber-500" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-[11px] font-bold sm:text-xs"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === "bn"
                  ? "bg-blue-800 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              বাংলা
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all ${
                lang === "en"
                  ? "bg-blue-800 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Globe className="h-3 w-3" />
              EN
            </button>
          </div>

          <a
            href="tel:01720489108"
            className="hidden items-center gap-1.5 rounded-xl bg-blue-800 px-3.5 py-2 text-xs font-extrabold text-white shadow-sm transition hover:bg-blue-900 sm:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5 text-amber-300" />
            <span>01720-489108</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 xl:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 xl:hidden">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-blue-50 text-blue-800"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4 text-amber-500" />}
                  {item.label}
                </Link>
              );
            })}
            <a
              href="tel:01720489108"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-blue-800 px-3 py-2.5 text-center text-sm font-extrabold text-white"
            >
              <PhoneCall className="h-4 w-4 text-amber-300" />
              {t.nav.enrollBtn}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
