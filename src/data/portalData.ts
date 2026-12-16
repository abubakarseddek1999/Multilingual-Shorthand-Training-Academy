import {
  CourseClassItem,
  CourseSheetItem,
  StudentEnrollment,
} from "@/types/academy";

export const INITIAL_CLASSES: CourseClassItem[] = [
  {
    id: "cls-1",
    title: "ক্লাস ০১: বাংলা ও ইংরেজি সাঁটলিপি পরিচিতি ও ওরিয়েন্টেশন",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বেসিক স্ট্রোক, কলম ধরার নিয়ম, রেখার দিক ও দৈর্ঘ্য পরিচিতি",
    schedule: "১৫ জানুয়ারি ২০২৭ • রাত ৯:১৫ টা (Zoom)",
    zoomLink: "https://zoom.us/j/93391040101",
    recordedLink: "https://www.facebook.com/share/v/18bqNVgRm7/",
    status: "Recorded",
    createdAt: "2026-12-10",
  },
  {
    id: "cls-2",
    title: "ক্লাস ০২: বাংলা ব্যঞ্জনবর্ণ ও স্বরচিহ্নের প্রাথমিক সংযোগ",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "সরল ও বক্ররেখা সংযোগ এবং পেনসিল/কলমে দ্রুত স্ট্রোক অনুশীলন",
    schedule: "সোমবার • রাত ৯:১৫ টা (Zoom)",
    zoomLink: "https://zoom.us/j/93391040102",
    recordedLink: "https://www.facebook.com/share/v/18dQ2pTMJK/",
    status: "Live",
    createdAt: "2026-12-12",
  },
  {
    id: "cls-3",
    title: "ক্লাস ০৩: ডিকটেশন স্পিড বাড়ানোর কৌশল ও ব্রিফ শিট চর্চা",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "পুনরাবৃত্ত শব্দের ব্রিফ ব্যবহার এবং ৬০→৮০ WPM ট্রানজিশন",
    schedule: "বুধবার • রাত ৯:১৫ টা (Zoom)",
    zoomLink: "https://zoom.us/j/93391040103",
    recordedLink: "https://www.facebook.com/share/v/1EFM7YRvZm/",
    status: "Upcoming",
    createdAt: "2026-12-15",
  },
];

export const INITIAL_SHEETS: CourseSheetItem[] = [
  {
    id: "sht-1",
    title: "বাংলা সাঁটলিপি সম্পূর্ণ বেসিক PDF বই",
    category: "PDF Book",
    level: "Basic → 100 WPM",
    description:
      "মৌলিক ব্যঞ্জনবর্ণ, স্বরচিহ্ন, হুক, লুপ এবং সরকারি পরীক্ষার মডেল আউটলাইনসহ পূর্ণাঙ্গ গাইড।",
    pdfUrl: "https://t.me/shorthand_academy_sheets",
    createdAt: "2026-12-01",
  },
  {
    id: "sht-2",
    title: "ইংরেজি Pitman Shorthand মূল PDF বই ও গ্রামালগ",
    category: "PDF Book",
    level: "Basic → 120 WPM",
    description:
      "ইংরেজি শর্টহ্যান্ডের সকল বেসিক লেসন, গ্রামালগ ও ফ্রেজোগ্রাফি অনুশীলন।",
    pdfUrl: "https://t.me/shorthand_academy_sheets",
    createdAt: "2026-12-02",
  },
  {
    id: "sht-3",
    title: "১০০+ বাংলা ও ইংরেজি ডিকটেশন শিট (সেট-০১: নদ-নদী ও বাজেট)",
    category: "Dictation Sheet",
    level: "60–100 WPM",
    description:
      "মন্ত্রণালয়, পিএসসি ও সুপ্রীম কোর্ট পরীক্ষার জন্য বাছাইকৃত ডিকটেশন প্যাসেজ ও ট্রান্সক্রিপশন কী।",
    pdfUrl: "https://t.me/shorthand_academy_sheets",
    createdAt: "2026-12-05",
  },
  {
    id: "sht-4",
    title: "বাংলা ও ইংরেজি প্রচলিত ব্রিফ শিট (মাস্টার লিস্ট)",
    category: "Brief Sheet",
    level: "All Batches",
    description:
      "বাংলাদেশ, মন্ত্রণালয়, আদালত, সচিবালয় ও বহুল ব্যবহৃত দাপ্তরিক শব্দের ব্রিফ চার্ট।",
    pdfUrl: "https://t.me/shorthand_academy_sheets",
    createdAt: "2026-12-08",
  },
];

export const INITIAL_ENROLLMENTS: StudentEnrollment[] = [
  {
    id: "enr-demo-approved",
    fullName: "Demo Approved Student",
    mobile: "01700000000",
    facebookName: "Demo Student FB",
    district: "Dhaka",
    courseId: "online-regular-2027",
    courseTitle: "বেসিক থেকে অনলাইন সাঁটলিপি কোর্স (রেগুলার ব্যাচ ২০২৭)",
    paymentMethod: "bKash",
    senderNumber: "01700000000",
    transactionId: "BKS2027DEMO",
    status: "approved",
    createdAt: "2026-12-15",
    approvedAt: "2026-12-15",
  },
  {
    id: "enr-demo-pending",
    fullName: "Mehedi Hasan Shuvo",
    mobile: "01811223344",
    facebookName: "Mehedi Shuvo",
    district: "Kushtia",
    courseId: "online-regular-2027",
    courseTitle: "বেসিক থেকে অনলাইন সাঁটলিপি কোর্স (রেগুলার ব্যাচ ২০২৭)",
    paymentMethod: "Nagad",
    senderNumber: "01811223344",
    transactionId: "NGD998877",
    status: "pending",
    createdAt: "2026-12-16",
  },
];
