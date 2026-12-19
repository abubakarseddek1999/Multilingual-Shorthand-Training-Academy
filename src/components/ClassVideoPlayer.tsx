"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Maximize2,
  Minimize2,
  Play,
  PlayCircle,
  X,
} from "lucide-react";
import { resolveClassVideo } from "@/lib/videoEmbed";
import { CourseClassItem, Language } from "@/types/academy";

interface ClassVideoPlayerProps {
  classItem: CourseClassItem;
  lang: Language;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  currentIndex: number;
  totalWithVideo: number;
  autoPlay?: boolean;
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

function getSafePosterSrc(raw?: string): string {
  if (!raw) return "/banner.jpg";
  const trimmed = raw.trim();
  if (!trimmed) return "/banner.jpg";
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed;
  if (/^data:image\/(png|jpeg|jpg|webp|gif);base64,/i.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:"
      ? trimmed
      : "/banner.jpg";
  } catch {
    return "/banner.jpg";
  }
}

export function ClassVideoPlayer({
  classItem,
  lang,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalWithVideo,
  autoPlay = false,
  isCompleted = false,
  onToggleComplete,
}: ClassVideoPlayerProps) {
  const [hasStarted, setHasStarted] = useState(autoPlay);
  const video = resolveClassVideo(classItem.recordedLink, { autoPlay: true });
  const posterSrc = getSafePosterSrc(classItem.thumbnailUrl);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, []);

  const toggleFullscreen = async () => {
    const el = stageRef.current;
    if (!el) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (el.requestFullscreen) {
        await el.requestFullscreen();
      }
    } catch {
      // Fallback: native player fullscreen remains available
    }
  };

  return (
    <div
      ref={stageRef}
      className="flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950 text-white shadow-xl"
    >
      {/* Minimal Clean Title Bar */}
      <div className="flex items-center justify-between gap-3 bg-slate-900 px-4 py-3">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="shrink-0 text-[11px] font-bold text-amber-400">
              {currentIndex + 1}/{totalWithVideo}
            </span>
            <h2 className="truncate text-sm font-bold text-white sm:text-base">
              {classItem.title}
            </h2>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          {onToggleComplete && (
            <button
              type="button"
              onClick={onToggleComplete}
              className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[11px] font-bold transition ${
                isCompleted
                  ? "bg-emerald-500 text-slate-950 hover:bg-emerald-400"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
              aria-pressed={isCompleted}
              title={
                isCompleted
                  ? lang === "bn"
                    ? "সম্পন্ন চিহ্ন সরান"
                    : "Mark incomplete"
                  : lang === "bn"
                  ? "ক্লাস সম্পন্ন করুন"
                  : "Mark complete"
              }
            >
              {isCompleted ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
              ) : (
                <Circle className="h-3.5 w-3.5" />
              )}
              <span className="hidden sm:inline">
                {isCompleted
                  ? lang === "bn"
                    ? "সম্পন্ন"
                    : "Completed"
                  : lang === "bn"
                  ? "সম্পন্ন করুন"
                  : "Mark Done"}
              </span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20"
            aria-label={
              isFullscreen
                ? lang === "bn"
                  ? "ফুল স্ক্রিন বন্ধ করুন"
                  : "Exit full screen"
                : lang === "bn"
                ? "ফুল স্ক্রিন দেখুন"
                : "Full screen"
            }
            title={
              isFullscreen
                ? lang === "bn"
                  ? "ফুল স্ক্রিন বন্ধ করুন"
                  : "Exit full screen"
                : lang === "bn"
                ? "ফুল স্ক্রিন"
                : "Full screen"
            }
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" />
            ) : (
              <Maximize2 className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white/10 text-slate-200 transition hover:bg-white/20 hover:text-white"
            aria-label={lang === "bn" ? "বন্ধ করুন" : "Close player"}
            title={lang === "bn" ? "বন্ধ করুন" : "Close"}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Clean Video Stage with Taller Mobile Height & Branded Academy Poster Facade */}
      <div
        className={
          isFullscreen
            ? "relative min-h-0 w-full flex-1 bg-slate-950"
            : "relative h-[380px] w-full bg-slate-950 sm:h-[440px] md:h-auto md:aspect-video"
        }
      >
        {!video ? (
          <div className="flex h-full flex-col items-center justify-center px-6 text-center text-slate-300">
            <PlayCircle className="h-10 w-10 text-slate-500" />
            <p className="mt-2 text-xs font-semibold sm:text-sm">
              {lang === "bn"
                ? "ভিডিও যুক্ত করা হয়নি।"
                : "No video attached yet."}
            </p>
          </div>
        ) : !hasStarted && (video.kind === "iframe" || video.kind === "direct") ? (
          <button
            type="button"
            onClick={() => setHasStarted(true)}
            className="group relative h-full w-full overflow-hidden bg-slate-950 text-left focus:outline-none focus:ring-2 focus:ring-amber-400 focus:ring-inset"
            aria-label={`${lang === "bn" ? "ক্লাস চালু করুন:" : "Play class:"} ${classItem.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={posterSrc}
              alt={classItem.title}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/50" />

            {/* Subtle Academy Header inside Poster */}
            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 sm:top-4 sm:left-4 sm:right-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-950/70 py-1 pr-3 pl-1 backdrop-blur-sm">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/academy-logo.jpg"
                  alt="Academy Logo"
                  className="h-6 w-6 rounded-full object-cover"
                />
                <span className="text-[10px] font-bold text-white sm:text-xs">
                  {lang === "bn"
                    ? "মাল্টিলিঙ্গুয়াল শর্টহ্যান্ড একাডেমি"
                    : "Multilingual Shorthand Academy"}
                </span>
              </div>
              <span className="rounded-full bg-amber-400 px-2.5 py-1 text-[10px] font-extrabold text-slate-950 sm:text-xs">
                {lang === "bn"
                  ? `ক্লাস ${currentIndex + 1}`
                  : `Class ${currentIndex + 1}`}
              </span>
            </div>

            {/* Clean Golden Play Button */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-amber-400 text-slate-950 shadow-2xl ring-4 ring-white/25 transition duration-200 group-hover:scale-110 group-hover:bg-amber-300 sm:h-20 sm:w-20">
                <Play className="ml-1 h-7 w-7 fill-slate-950 sm:h-9 sm:w-9" />
              </span>
            </div>

            {/* Bottom Class Title inside Poster */}
            <div className="absolute right-4 bottom-3 left-4 sm:bottom-5">
              <p className="line-clamp-2 text-xs font-extrabold text-white drop-shadow sm:text-base">
                {classItem.title}
              </p>
            </div>
          </button>
        ) : video.kind === "direct" ? (
          <video
            key={video.src}
            src={video.src}
            controls
            autoPlay
            playsInline
            controlsList="nodownload"
            className="h-full w-full object-contain"
          >
            {lang === "bn"
              ? "আপনার ব্রাউজার এই ভিডিও প্লে করতে পারছে না।"
              : "Your browser does not support video playback."}
          </video>
        ) : video.kind === "iframe" ? (
          <iframe
            key={video.src}
            src={video.src}
            title={classItem.title}
            className="h-full w-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 px-6 text-center">
            <PlayCircle className="h-12 w-12 text-amber-400" />
            <a
              href={video.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-slate-950 transition hover:bg-amber-300"
            >
              <PlayCircle className="h-4 w-4" />
              {lang === "bn" ? "ভিডিও চালু করুন" : "Play Video"}
            </a>
          </div>
        )}
      </div>

      {/* Minimal Bottom Bar: Prev / Fullscreen / Next */}
      <div className="flex items-center justify-between gap-2 bg-slate-900 px-3 py-2.5 sm:px-4">
        <button
          type="button"
          onClick={onPrev}
          disabled={!onPrev}
          className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>{lang === "bn" ? "আগের ক্লাস" : "Previous"}</span>
        </button>

        <button
          type="button"
          onClick={toggleFullscreen}
          className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3 py-1.5 text-xs font-extrabold text-slate-950 transition hover:bg-amber-300"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "ছোট করুন" : "Exit"}</span>
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{lang === "bn" ? "ফুল স্ক্রিন" : "Full Screen"}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!onNext}
          className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>{lang === "bn" ? "পরের ক্লাস" : "Next"}</span>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
