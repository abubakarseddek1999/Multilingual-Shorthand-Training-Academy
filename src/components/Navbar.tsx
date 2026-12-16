"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Feather,
  Globe,
  Menu,
  Sparkles,
  X,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: t.nav.home },
    { href: "/#courses", label: t.nav.courses },
    { href: "/#dictation-guide", label: t.nav.guide },
    { href: "/job-holders", label: t.nav.jobHolders, icon: Award },
    { href: "/poster", label: t.nav.posterStudio, icon: Sparkles },
    { href: "/#admission", label: t.nav.contact },
  ];

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-emerald-900/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-700 to-teal-900 text-amber-300 shadow-md shadow-emerald-900/20 transition-transform group-hover:scale-105">
            <Feather className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight text-slate-900 sm:text-base">
              {t.brandName}
            </div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
              {t.brandSub}
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {Icon && <Icon className="h-4 w-4 text-emerald-700" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          {/* Language Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 p-0.5 text-xs font-bold"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 transition-all ${
                lang === "en"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Globe className="h-3 w-3" />
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              className={`rounded-full px-2.5 py-1 transition-all ${
                lang === "bn"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              বাংলা
            </button>
          </div>

          <Link
            href="/#admission"
            className="hidden rounded-xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-900/20 transition hover:bg-emerald-800 sm:inline-flex"
          >
            {t.nav.enrollBtn}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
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
                      ? "bg-emerald-50 text-emerald-800"
                      : "text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  {Icon && <Icon className="h-4 w-4 text-emerald-700" />}
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/#admission"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-lg bg-emerald-700 px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              {t.nav.enrollBtn}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
