"use client";

import React from "react";
import Link from "next/link";
import { MapPin, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-blue-200 shadow-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/academy-logo.jpg"
                  alt="Academy Logo"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <div className="font-extrabold text-blue-900">{t.brandName}</div>
                <div className="text-xs font-bold text-amber-600">{t.brandSub}</div>
              </div>
            </div>
            <div className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-800">
              <ShieldCheck className="h-3.5 w-3.5 text-amber-600" />
              <span>Govt. Reg: No. 3391, R.C. No. 401</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-900">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/" className="transition hover:text-blue-700">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link href="/enroll" className="transition hover:text-blue-700">
                  {lang === "bn" ? "কোর্সে ভর্তি ও পেমেন্ট" : "Course Enrollment"}
                </Link>
              </li>
              <li>
                <Link href="/student" className="transition hover:text-blue-700">
                  {lang === "bn" ? "শিক্ষার্থী পোর্টাল (ক্লাস ও শিট)" : "Student Portal"}
                </Link>
              </li>
              <li>
                <Link href="/admin" className="transition hover:text-blue-700">
                  {lang === "bn" ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard"}
                </Link>
              </li>
              <li>
                <Link href="/job-holders" className="transition hover:text-blue-700">
                  {t.nav.jobHolders}
                </Link>
              </li>
              <li>
                <Link href="/poster" className="transition hover:text-blue-700">
                  {t.nav.posterStudio}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-900">
              {t.footer.programs}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>Zoom Live Online Batch (Jan–Jun 2027)</li>
              <li>Bangla Shorthand (80–100 WPM)</li>
              <li>English Pitman Shorthand (120 WPM)</li>
              <li>Govt. Approved Certificate Track</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-blue-900">
              {t.footer.contact}
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-blue-700" />
                <a href="tel:01720489108" className="font-bold text-blue-800 hover:underline">
                  WhatsApp / Call: 01720-489108
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="text-xs text-slate-600">
                  bKash: 01760-667111 • Nagad: 01581-860106
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span className="text-xs text-slate-600">{t.admission.campusAddr}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © 2026 {t.brandName} {t.brandSub}. {t.footer.rights}
          </p>
          <p className="font-semibold text-blue-800">
            Govt. Reg: No. 3391, R.C. No. 401 • Bangla &amp; English Shorthand
          </p>
        </div>
      </div>
    </footer>
  );
}
