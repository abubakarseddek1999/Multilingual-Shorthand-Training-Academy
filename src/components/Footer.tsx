"use client";

import React from "react";
import Link from "next/link";
import { Feather, Mail, MapPin, Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-emerald-950/10 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-amber-300">
                <Feather className="h-5 w-5" />
              </div>
              <div>
                <div className="font-bold text-white">{t.brandName}</div>
                <div className="text-xs text-emerald-400">{t.brandSub}</div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/#courses" className="hover:text-emerald-400 transition">
                  {t.nav.courses}
                </Link>
              </li>
              <li>
                <Link href="/#dictation-guide" className="hover:text-emerald-400 transition">
                  {t.nav.guide}
                </Link>
              </li>
              <li>
                <Link href="/job-holders" className="hover:text-emerald-400 transition">
                  {t.nav.jobHolders}
                </Link>
              </li>
              <li>
                <Link href="/poster" className="hover:text-emerald-400 transition">
                  {t.nav.posterStudio}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.programs}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>Bangla Shorthand (80–100 WPM)</li>
              <li>English Pitman Shorthand (120 WPM)</li>
              <li>Govt. Stenographer &amp; Steno-Typist</li>
              <li>Multilingual Typing &amp; Transcription</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                <span>{t.admission.campusAddr}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{t.admission.phoneVal}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>admissions@shorthandacademy.edu.bd</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {t.brandName} {t.brandSub}. {t.footer.rights}
          </p>
          <p className="text-emerald-400/80">
            Bangla • English • Multilingual Stenography
          </p>
        </div>
      </div>
    </footer>
  );
}
