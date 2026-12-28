import React from "react";
import { PROFILE, type OwnershipLevel } from "@/data/portfolio";

export function BlueStar({
  className = "w-6 h-6",
  color = "#1A56B0",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M18 2.5L21.9 13.1L33 13.4L24.2 20.1L27.3 31L18 24.5L8.7 31L11.8 20.1L3 13.4L14.1 13.1L18 2.5Z"
        fill={color}
      />
    </svg>
  );
}

export function BlueStarburst({
  className = "w-16 h-16",
  color = "#1A56B0",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M48 4L54 38L84 16L62 45L96 52L61 58L82 86L52 63L46 97L41 62L12 83L35 55L4 48L37 42L18 14L44 37L48 4Z"
        fill={color}
      />
    </svg>
  );
}

export function RedPaperclip({ className = "w-12 h-12" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M44.5 14.5L20.5 38.5C17.2 41.8 17.2 47.1 20.5 50.4C23.8 53.7 29.1 53.7 32.4 50.4L53.2 29.6C58.2 24.6 58.2 16.5 53.2 11.5C48.2 6.5 40.1 6.5 35.1 11.5L13.5 33.1C10.1 36.5 10.1 42 13.5 45.4"
        stroke="#B9262B"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SectionPill({
  children,
  variant = "blue",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "blue" | "red";
  className?: string;
}) {
  const bg = variant === "blue" ? "bg-[#1A56B0]" : "bg-[#B9262B]";
  return (
    <div
      className={`inline-block ${bg} text-white font-bold uppercase tracking-wider text-xs sm:text-sm px-4 py-2 ${className}`}
    >
      {children}
    </div>
  );
}

export function WashiTape({
  children,
  variant = "yellow",
  className = "",
}: {
  children: React.ReactNode;
  variant?: "yellow" | "beige" | "red" | "blue";
  className?: string;
}) {
  const styles = {
    yellow: "bg-[#FBE86F] text-[#22252A]",
    beige: "bg-[#DFD6C0] text-[#4A2F22]",
    red: "bg-[#B9262B] text-white",
    blue: "bg-[#1A56B0] text-white",
  }[variant];

  return (
    <span
      className={`inline-block font-extrabold uppercase tracking-wider text-xs sm:text-sm px-4 py-1.5 shadow-sm select-none ${styles} ${className}`}
    >
      {children}
    </span>
  );
}

export function OwnershipBadge({ level }: { level: OwnershipLevel }) {
  const styles: Record<OwnershipLevel, string> = {
    EXECUTION: "bg-[#1A56B0]/12 text-[#1A56B0] border-[#1A56B0]/30",
    COORDINATION: "bg-[#B9262B]/12 text-[#B9262B] border-[#B9262B]/30",
    SUPPORT: "bg-[#4A7C3E]/15 text-[#2F5B25] border-[#4A7C3E]/30",
    PARTICIPATION: "bg-[#7A6338]/15 text-[#5A4723] border-[#7A6338]/30",
  };
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${styles[level]}`}
    >
      {level}
    </span>
  );
}

export function SlideFrame({
  id,
  pageNumber,
  children,
  className = "",
}: {
  id: string;
  pageNumber: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className="slide-section scroll-mt-20 py-5 sm:py-8 px-3 sm:px-5 lg:px-7"
    >
      <div className="max-w-[1440px] mx-auto">
        <div
          className={`paper-sheet relative rounded-sm px-5 py-7 sm:px-9 sm:py-9 lg:px-12 lg:py-11 overflow-hidden ${className}`}
        >
          {children}
        </div>
        {/* Slide footer bar matching template bottom strip */}
        <div className="mt-2.5 px-2 flex items-center justify-between text-[11px] sm:text-xs font-bold tracking-wider uppercase text-[#2F3E2E]">
          <span>{PROFILE.footerLabel}</span>
          <span className="text-[#1A56B0] font-extrabold text-sm">
            {pageNumber}
          </span>
        </div>
      </div>
    </section>
  );
}
