import {
  CourseClassItem,
  CourseSheetItem,
  StudentEnrollment,
} from "@/types/academy";

export const INITIAL_CLASSES: CourseClassItem[] = [
  {
    id: "cls-1",
    courseId: "online-regular-2027",
    title: "ক্লাস নং-১: সাঁটলিপির বেসিক ক্লাস | বাংলা ও ইংরেজি লেসন-১",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "সাঁটলিপি শিখুন ঘরে বসে — বাংলা ও ইংরেজি লেসন-১ (বেসিক স্ট্রোক, কলম ধরার নিয়ম ও রেখা পরিচিতি)",
    schedule: "১৫ জানুয়ারি ২০২৭ • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040101",
    recordedLink: "https://www.youtube.com/embed/QinyJMFU7BI",
    status: "Recorded",
    createdAt: "2026-12-10",
  },
  {
    id: "cls-2",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-২: সাঁটলিপি শেখার সহজ উপায় | বাংলা লেসন-২",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-২ — সাঁটলিপি শেখার সহজ উপায় ও প্রাথমিক অনুশীলন (Multilingual Shorthand Training Academy)",
    schedule: "সোমবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040102",
    recordedLink: "https://www.youtube.com/embed/Zabnis4rDRI",
    status: "Recorded",
    createdAt: "2026-12-12",
  },
  {
    id: "cls-3",
    courseId: "english-shorthand",
    title: "ক্লাস নং-৩: ইংরেজি সাঁটলিপির সবচেয়ে গুরুত্বপূর্ণ ক্লাস | ইংরেজি লেসন-২",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "ইংরেজি লেসন-২ — ইংরেজি সাঁটলিপির সবচেয়ে গুরুত্বপূর্ণ বেসিক ক্লাস ও অনুশীলন",
    schedule: "বুধবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040103",
    recordedLink: "https://www.youtube.com/embed/mYKtNSUfpr4",
    status: "Recorded",
    createdAt: "2026-12-15",
  },
  {
    id: "cls-4",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৪: বাংলা সাঁটলিপি | সহজ শব্দ গঠন | বাংলা লেসন-৩",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-৩ — সহজ শব্দ গঠন ও ঘরে বসে সাঁটলিপি অনুশীলন",
    schedule: "রবিবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040104",
    recordedLink: "https://www.youtube.com/embed/bMB2KWkoJ14",
    status: "Recorded",
    createdAt: "2026-12-16",
  },
  {
    id: "cls-5",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৫: ঘরে বসে সাঁটলিপি শিখুন | বাংলা লেসন-৪",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-৪ — ঘরে বসে সাঁটলিপি অনুশীলন (Multilingual Shorthand Training Academy)",
    schedule: "মঙ্গলবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040105",
    recordedLink: "https://www.youtube.com/embed/S_JfFfNqKM8",
    status: "Recorded",
    createdAt: "2026-12-17",
  },
  {
    id: "cls-6",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৬: সাঁটলিপি শিখুন ঘরে বসে | বাংলা লেসন-৫ | শব্দ গঠন ও বাক্য গঠন",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-৫ — শব্দ গঠন ও বাক্য গঠন অনুশীলন",
    schedule: "বুধবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040106",
    recordedLink: "https://www.youtube.com/embed/r8pbPssZTwo",
    status: "Recorded",
    createdAt: "2026-12-17",
  },
  {
    id: "cls-7",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৭: সাঁটলিপি শিখুন ঘরে বসে | বাংলা লেসনঃ ৬-৮",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন ৬–৮ — ধারাবাহিক নিয়ম ও দ্রুত অনুশীলন",
    schedule: "বৃহস্পতিবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040107",
    recordedLink: "https://www.youtube.com/embed/k339t8Ttw0s",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  {
    id: "cls-8",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৮: সাঁটলিপি টিউটোরিয়াল | বাংলা লেসন-৯",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-৯ — সাঁটলিপি টিউটোরিয়াল ও প্র্যাকটিস",
    schedule: "শুক্রবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040108",
    recordedLink: "https://www.youtube.com/embed/RP1FjYwmYQk",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  {
    id: "cls-9",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-৯: সাঁটলিপি টিউটোরিয়াল | বাংলা লেসন-১০",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-১০ — সাঁটলিপি টিউটোরিয়াল ও অনুশীলন",
    schedule: "শনিবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040109",
    recordedLink: "https://www.youtube.com/embed/t3rdWKYaJxA",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  {
    id: "cls-10",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-১০: সাঁটলিপি বাংলা লেসন-১১",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-১১ — সাঁটলিপি টিউটোরিয়াল ও ডিকটেশন প্রস্তুতি",
    schedule: "সোমবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040110",
    recordedLink: "https://www.youtube.com/embed/oUD_8YtWaJ4",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  {
    id: "cls-11",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-১১: বাংলা সাঁটলিপি টিউটোরিয়াল | বাংলা লেসন-১২",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-১২ — Multilingual Shorthand Training Academy",
    schedule: "মঙ্গলবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040111",
    recordedLink: "https://www.youtube.com/embed/dFCVibk5ziM",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  {
    id: "cls-12",
    courseId: "bangla-shorthand",
    title: "ক্লাস নং-১২: সাঁটলিপি টিউটোরিয়াল | বাংলা লেসন-১৩",
    batch: "জানুয়ারি–জুন / ২০২৭",
    topic: "বাংলা লেসন-১৩ — Multilingual Shorthand Training Academy",
    schedule: "বুধবার • রাত ৯:১৫ টা (Zoom)",
    thumbnailUrl: "/banner.jpg",
    zoomLink: "https://zoom.us/j/93391040112",
    recordedLink: "https://www.youtube.com/embed/3tMmm1ZsUgI",
    status: "Recorded",
    createdAt: "2026-12-18",
  },
  ...buildUpcomingClasses(13, 40),
];

function toBanglaNumber(num: number): string {
  const digits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(num)
    .split("")
    .map((d) => digits[Number(d)] ?? d)
    .join("");
}

function buildUpcomingClasses(start: number, end: number): CourseClassItem[] {
  const items: CourseClassItem[] = [];
  for (let n = start; n <= end; n += 1) {
    const bnNum = toBanglaNumber(n);
    const isEnglishTrack = n % 4 === 0;
    items.push({
      id: `cls-${n}`,
      courseId: isEnglishTrack ? "english-shorthand" : "bangla-shorthand",
      title: `ক্লাস নং-${bnNum}: ${
        isEnglishTrack ? "ইংরেজি সাঁটলিপি (আসন্ন)" : "বাংলা সাঁটলিপি (আসন্ন)"
      }`,
      batch: "জানুয়ারি–জুন / ২০২৭",
      topic: isEnglishTrack
        ? "আসন্ন ইংরেজি সাঁটলিপি ও ডিকটেশন অনুশীলন ক্লাস — ভিডিও শীঘ্রই যুক্ত করা হবে।"
        : "আসন্ন বাংলা সাঁটলিপি ও ডিকটেশন অনুশীলন ক্লাস — ভিডিও শীঘ্রই যুক্ত করা হবে।",
      schedule: "শীঘ্রই আসছে (Upcoming)",
      thumbnailUrl: "/banner.jpg",
      zoomLink: "",
      recordedLink: "",
      status: "Upcoming",
      createdAt: "2026-12-19",
    });
  }
  return items;
}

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
