"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAcademyData } from "@/context/AcademyDataContext";
import { COURSES } from "@/data/courses";
import { PaymentMethod, StudentEnrollment } from "@/types/academy";

export function EnrollClient() {
  const searchParams = useSearchParams();
  const initialCourseId = searchParams.get("courseId") || COURSES[0].id;
  return <EnrollInner key={initialCourseId} initialCourseId={initialCourseId} />;
}

function EnrollInner({ initialCourseId }: { initialCourseId: string }) {
  const { lang } = useLanguage();
  const { submitEnrollment, findEnrollmentByMobile } = useAcademyData();

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [facebookName, setFacebookName] = useState("");
  const [district, setDistrict] = useState("");
  const [courseId, setCourseId] = useState(
    COURSES.some((c) => c.id === initialCourseId)
      ? initialCourseId
      : COURSES[0].id
  );
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bKash");
  const [senderNumber, setSenderNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [submittedRecord, setSubmittedRecord] =
    useState<StudentEnrollment | null>(null);

  const [statusQuery, setStatusQuery] = useState("");
  const [checkedRecord, setCheckedRecord] = useState<
    StudentEnrollment | null | "not-found"
  >(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedCourse =
      COURSES.find((c) => c.id === courseId) ?? COURSES[0];
    const created = submitEnrollment({
      fullName: fullName.trim(),
      mobile: mobile.trim(),
      facebookName: facebookName.trim(),
      district: district.trim(),
      courseId: selectedCourse.id,
      courseTitle: lang === "bn" ? selectedCourse.titleBn : selectedCourse.title,
      paymentMethod,
      senderNumber: senderNumber.trim() || mobile.trim(),
      transactionId: transactionId.trim() || "PENDING-TRX",
    });
    setSubmittedRecord(created);
    setStatusQuery(created.mobile);
    setCheckedRecord(created);
  };

  const handleStatusCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (!statusQuery.trim()) return;
    const found = findEnrollmentByMobile(statusQuery);
    setCheckedRecord(found ?? "not-found");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="border-b border-slate-200 bg-gradient-to-br from-white via-blue-50/70 to-amber-50/40 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-extrabold text-blue-900">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-500" />
            <span>
              {lang === "bn"
                ? "জানুয়ারি–জুন / ২০২৭ ব্যাচ • অনলাইন ভর্তি ও পেমেন্ট সাবমিশন"
                : "Jan–Jun 2027 Batch • Online Course Enrollment & Payment"}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {lang === "bn"
              ? "কোর্সে ভর্তি হোন এবং পেমেন্ট তথ্য জমা দিন"
              : "Enroll in Course & Submit Payment Details"}
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {lang === "bn"
              ? "বিকাশ বা নগদে কোর্স ফি (১,০০০/-) Send Money করে নিচের ফর্মটি পূরণ করুন। অ্যাডমিন অনুমোদনের পর আপনার মোবাইল নম্বর দিয়ে প্রথমবার পাসওয়ার্ড সেট করে সকল ক্লাস ও PDF শিট অ্যাক্সেস করতে পারবেন।"
              : "Send the 1,000 BDT course fee via bKash or Nagad and submit this form. Once approved by Admin, log in with your mobile number and set your password for the first time to unlock all classes and PDF sheets."}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left: Payment Info + Status Checker */}
        <div className="space-y-6 lg:col-span-5">
          {/* Payment Numbers Card */}
          <div className="rounded-3xl border border-blue-200 bg-white p-6 shadow-sm">
            <div className="flex items-center gap-2 text-blue-900">
              <CreditCard className="h-5 w-5 text-amber-600" />
              <h2 className="text-lg font-extrabold">
                {lang === "bn"
                  ? "ধাপ ১: কোর্স ফি Send Money করুন (১,০০০/-)"
                  : "Step 1: Send Money Course Fee (1,000 BDT)"}
              </h2>
            </div>

            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-pink-200 bg-pink-50 p-4">
                <div className="text-xs font-bold text-pink-800">
                  {lang === "bn" ? "বিকাশ (Personal)" : "bKash (Personal)"}
                </div>
                <div className="mt-1 text-lg font-extrabold text-pink-950">
                  01760-667111
                </div>
              </div>
              <div className="rounded-2xl border border-orange-200 bg-orange-50 p-4">
                <div className="text-xs font-bold text-orange-800">
                  {lang === "bn" ? "নগদ (Personal)" : "Nagad (Personal)"}
                </div>
                <div className="mt-1 text-lg font-extrabold text-orange-950">
                  01581-860106
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-700 ring-1 ring-slate-200">
              <p className="font-bold text-blue-900">
                {lang === "bn"
                  ? "অনুমোদন পরবর্তী সুবিধা:"
                  : "After Admin Approval:"}
              </p>
              <p>
                {lang === "bn"
                  ? "✅ আপনার মোবাইল নম্বর দিয়ে শিক্ষার্থী পোর্টালে লগইন ও প্রথমবার পাসওয়ার্ড সেট করতে পারবেন।"
                  : "✅ Log in to Student Portal with your mobile number & set your first-time password."}
              </p>
              <p>
                {lang === "bn"
                  ? "✅ সকল লাইভ Zoom ক্লাস, রেকর্ডেড ভিডিও, ১০০+ ডিকটেশন শিট ও PDF বই আনলক হবে।"
                  : "✅ Unlock all Zoom live classes, recordings, 100+ dictation sheets & PDF books."}
              </p>
            </div>

            <a
              href="https://wa.me/8801720489108"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-extrabold text-emerald-900 transition hover:bg-emerald-100"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" />
              <span>WhatsApp Helpline: 01720-489108</span>
            </a>
          </div>

          {/* Check Approval Status Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-base font-extrabold text-slate-900">
              {lang === "bn"
                ? "ভর্তি স্ট্যাটাস যাচাই করুন"
                : "Check Your Enrollment Status"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {lang === "bn"
                ? "আপনার মোবাইল নম্বর দিয়ে অনুমোদন হয়েছে কিনা দেখুন।"
                : "Enter your mobile number to check approval status."}
            </p>

            <form onSubmit={handleStatusCheck} className="mt-3 flex gap-2">
              <input
                type="tel"
                value={statusQuery}
                onChange={(e) => setStatusQuery(e.target.value)}
                placeholder="017XXXXXXXX"
                className="flex-1 rounded-xl border border-slate-300 px-3.5 py-2 text-sm outline-none focus:border-blue-700"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
              >
                <Search className="h-3.5 w-3.5" />
                {lang === "bn" ? "চেক" : "Check"}
              </button>
            </form>

            {checkedRecord === "not-found" && (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs font-semibold text-slate-600">
                {lang === "bn"
                  ? "এই নম্বরে কোনো ভর্তি আবেদন পাওয়া যায়নি।"
                  : "No enrollment found for this mobile number."}
              </div>
            )}

            {checkedRecord && checkedRecord !== "not-found" && (
              <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-slate-900">
                    {checkedRecord.fullName}
                  </span>
                  {checkedRecord.status === "approved" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                      <CheckCircle2 className="h-3 w-3" />
                      {lang === "bn" ? "অনুমোদিত" : "Approved"}
                    </span>
                  )}
                  {checkedRecord.status === "pending" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                      <Clock className="h-3 w-3" />
                      {lang === "bn" ? "অপেক্ষমাণ" : "Pending"}
                    </span>
                  )}
                  {checkedRecord.status === "rejected" && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-rose-100 px-2.5 py-0.5 text-[11px] font-bold text-rose-800">
                      <XCircle className="h-3 w-3" />
                      {lang === "bn" ? "বাতিল" : "Rejected"}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  {checkedRecord.courseTitle} • {checkedRecord.mobile}
                </p>

                {checkedRecord.status === "approved" && (
                  <Link
                    href={`/student?mobile=${encodeURIComponent(
                      checkedRecord.mobile
                    )}`}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-blue-900"
                  >
                    <UserCheck className="h-4 w-4 text-amber-300" />
                    {lang === "bn"
                      ? "শিক্ষার্থী পোর্টালে লগইন ও পাসওয়ার্ড সেট করুন"
                      : "Go to Student Login & Set Password"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right: Enrollment Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-xl font-extrabold text-slate-900">
              {lang === "bn"
                ? "ধাপ ২: ভর্তি ও পেমেন্ট ফর্ম পূরণ করুন"
                : "Step 2: Submit Student & Payment Info"}
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {lang === "bn"
                ? "আপনার মোবাইল নম্বরটি পরবর্তীতে লগইনের জন্য ব্যবহৃত হবে।"
                : "Your mobile number will be used to log into the Student Portal."}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn" ? "কোর্স নির্বাচন করুন" : "Select Course"}
                </label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium outline-none focus:border-blue-700"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === "bn" ? c.titleBn : c.title} —{" "}
                      {lang === "bn" ? c.feeBn : c.fee}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn"
                    ? "আপনার নাম (SSC সনদ অনুযায়ী) *"
                    : "Full Name (Per SSC Certificate) *"}
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Md. Rakibul Hasan"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn"
                    ? "মোবাইল নম্বর (লগইনের জন্য) *"
                    : "Mobile Number (For Portal Login) *"}
                </label>
                <div className="relative mt-1.5">
                  <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="017XXXXXXXX"
                    className="w-full rounded-xl border border-slate-300 py-2.5 pr-4 pl-10 text-sm outline-none focus:border-blue-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn"
                    ? "Facebook প্রোফাইলের নাম *"
                    : "Facebook Profile Name *"}
                </label>
                <input
                  type="text"
                  required
                  value={facebookName}
                  onChange={(e) => setFacebookName(e.target.value)}
                  placeholder="Your Facebook Name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn" ? "আপনার জেলা *" : "District *"}
                </label>
                <input
                  type="text"
                  required
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  placeholder="e.g. Kushtia / Dhaka"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn" ? "পেমেন্ট মাধ্যম *" : "Payment Method *"}
                </label>
                <select
                  value={paymentMethod}
                  onChange={(e) =>
                    setPaymentMethod(e.target.value as PaymentMethod)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                >
                  <option value="bKash">bKash (01760-667111)</option>
                  <option value="Nagad">Nagad (01581-860106)</option>
                  <option value="Direct">Direct / Cash</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn"
                    ? "যে নম্বর থেকে টাকা পাঠিয়েছেন *"
                    : "Sender Mobile Number *"}
                </label>
                <input
                  type="tel"
                  required
                  value={senderNumber}
                  onChange={(e) => setSenderNumber(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wide text-slate-600">
                  {lang === "bn"
                    ? "Transaction ID (TrxID)"
                    : "Transaction ID (TrxID)"}
                </label>
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. BKS8A9X21"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-blue-700"
                />
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-800 px-5 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:bg-blue-900"
                >
                  {lang === "bn"
                    ? "ভর্তি ও পেমেন্ট তথ্য সাবমিট করুন"
                    : "Submit Enrollment & Payment Info"}
                  <ArrowRight className="h-4 w-4 text-amber-300" />
                </button>
              </div>
            </form>

            {submittedRecord && (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-sm text-emerald-950">
                <div className="flex items-center gap-2 font-extrabold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  <span>
                    {lang === "bn"
                      ? "আপনার আবেদন সফলভাবে জমা হয়েছে (অপেক্ষমাণ / Pending)!"
                      : "Enrollment submitted successfully (Pending Approval)!"}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-emerald-900">
                  {lang === "bn"
                    ? `মোবাইল নম্বর ${submittedRecord.mobile}-এ অ্যাডমিন অনুমোদন দেওয়ার পর আপনি শিক্ষার্থী পোর্টালে গিয়ে প্রথমবার পাসওয়ার্ড সেট করে সকল ক্লাস ও PDF শিট দেখতে পারবেন।`
                    : `Once Admin approves mobile number ${submittedRecord.mobile}, visit the Student Portal to set your password for the first time and unlock all classes & PDF sheets.`}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Link
                    href={`/student?mobile=${encodeURIComponent(
                      submittedRecord.mobile
                    )}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-blue-800 px-4 py-2 text-xs font-extrabold text-white hover:bg-blue-900"
                  >
                    {lang === "bn" ? "শিক্ষার্থী পোর্টাল" : "Student Portal"}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={`https://wa.me/8801720489108?text=${encodeURIComponent(
                      `Course Enrollment:\nName: ${submittedRecord.fullName}\nMobile: ${submittedRecord.mobile}\nFB: ${submittedRecord.facebookName}\nDistrict: ${submittedRecord.district}\nPayment: ${submittedRecord.paymentMethod} (${submittedRecord.senderNumber}) TrxID: ${submittedRecord.transactionId}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-extrabold text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {lang === "bn"
                      ? "WhatsApp-এ তথ্য পাঠান"
                      : "Confirm via WhatsApp"}
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
