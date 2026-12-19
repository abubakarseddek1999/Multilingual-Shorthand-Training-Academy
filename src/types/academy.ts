export type Language = "en" | "bn";

export type JobCategory =
  | "GOVT JOB"
  | "COURT"
  | "BANK"
  | "CORPORATE"
  | "INTERN";

export interface JobHolder {
  id: string;
  name: string;
  nameBn: string;
  designation: string;
  designationBn: string;
  organization: string;
  organizationBn: string;
  location: string;
  locationBn: string;
  batch: string;
  category: JobCategory;
  instituteOrDept: string;
  shorthandSpeed: string;
  imageUrl: string;
  posterUrl?: string;
  placedDate: string;
  posterTagline?: string;
}

export interface CourseItem {
  id: string;
  slug: string;
  badge: string;
  badgeBn: string;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  duration: string;
  durationBn: string;
  targetSpeed: string;
  targetSpeedBn: string;
  schedule: string;
  scheduleBn: string;
  fee: string;
  feeBn: string;
  highlights: string[];
  highlightsBn: string[];
  accent: "indigo" | "sky" | "amber" | "emerald";
}

export interface PosterConfig {
  topBadge: string;
  showCursor: boolean;
  brandTop: string;
  brandBottom: string;
  useAcademyLogo: boolean;
  congratsText: string;
  subtitle: string;
  bannerLine1: string;
  bannerLine2: string;
  studentName: string;
  designation: string;
  organization: string;
  location: string;
  batchNumber: string;
  batchLabel: string;
  studentImageUrl: string;
  imageZoom: number;
  imageOffsetX: number;
  imageOffsetY: number;
  theme: "victory-emerald" | "royal-navy" | "golden-court";
  showFlags: boolean;
  showSilhouettes: boolean;
  showTrophy: boolean;
  category: JobCategory;
  shorthandSpeed: string;
}

export type EnrollmentStatus = "pending" | "approved" | "rejected";

export type PaymentMethod = "bKash" | "Nagad" | "Direct";

export interface StudentEnrollment {
  id: string;
  fullName: string;
  mobile: string; // normalized digits e.g. 01720489108
  facebookName: string;
  district: string;
  courseId: string;
  courseTitle: string;
  paymentMethod: PaymentMethod;
  senderNumber: string;
  transactionId: string;
  status: EnrollmentStatus;
  password?: string; // set by student on first login after approval
  createdAt: string;
  approvedAt?: string;
  completedClassIds?: string[];
}

export type ClassStatus = "Upcoming" | "Live" | "Recorded";

export interface CourseClassItem {
  id: string;
  courseId?: string;
  title: string;
  batch: string;
  topic: string;
  schedule: string;
  thumbnailUrl?: string;
  zoomLink: string;
  recordedLink: string;
  status: ClassStatus;
  createdAt: string;
}

export type SheetCategory =
  | "Dictation Sheet"
  | "PDF Book"
  | "Brief Sheet"
  | "Study Material";

export interface CourseSheetItem {
  id: string;
  title: string;
  category: SheetCategory;
  level: string;
  description: string;
  pdfUrl: string;
  fileName?: string;
  createdAt: string;
}
