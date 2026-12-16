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
