import React from "react";
import { CV_DOWNLOADS, PROFILE } from "@/data/portfolio";
import { BlueStar, BlueStarburst, WashiTape } from "./Decorations";
import { ArrowDown, Download, Mail } from "lucide-react";

export function CoverSlide() {
  return (
    <section
      id="cover"
      className="slide-section min-h-[88vh] flex items-center justify-center px-4 py-12 sm:py-16 relative overflow-hidden"
    >
      <div className="max-w-[1060px] w-full mx-auto relative flex flex-col items-center justify-center text-center py-10 sm:py-16">
        {/* Hand-drawn decorative stars matching template Page 1 */}
        <BlueStarburst className="w-20 h-20 sm:w-28 sm:h-28 absolute top-2 left-2 sm:left-6 -rotate-6" />
        <BlueStarburst className="w-20 h-20 sm:w-28 sm:h-28 absolute bottom-2 right-2 sm:right-6 rotate-12" />
        <BlueStar className="w-5 h-5 absolute top-8 left-[28%] hidden sm:block" />
        <BlueStar className="w-9 h-9 absolute top-4 right-[32%] hidden sm:block rotate-12" />
        <BlueStar className="w-6 h-6 absolute top-10 right-[18%] hidden sm:block -rotate-6" />
        <BlueStar className="w-9 h-9 absolute bottom-10 left-[18%] hidden sm:block -rotate-12" />
        <BlueStar className="w-6 h-6 absolute bottom-12 left-[47%] hidden sm:block rotate-6" />

        {/* Main Center Composition */}
        <div className="relative inline-flex flex-col items-center">
          {/* Top-left 2026 tape badge */}
          <div className="self-start -mb-4 sm:-mb-6 ml-2 sm:ml-6 -rotate-8 z-20">
            <WashiTape variant="beige" className="text-base sm:text-xl px-5 py-2">
              {PROFILE.year}
            </WashiTape>
          </div>

          {/* Script subtitle matching "Marketing" in fortfolio.pdf */}
          <p className="outlined-cover-script text-5xl sm:text-7xl md:text-8xl z-10 select-none">
            HR &amp; Admin
          </p>

          {/* Giant chunky "Portfolio" */}
          <h1 className="outlined-cover-bold text-6xl sm:text-8xl md:text-[124px] -mt-3 sm:-mt-5 z-10 select-none">
            Portfolio
          </h1>

          {/* Bottom-right name tape badge matching "Du Thai" in fortfolio.pdf */}
          <div className="self-end -mt-3 sm:-mt-5 mr-2 sm:mr-10 rotate-6 z-20">
            <WashiTape
              variant="beige"
              className="text-base sm:text-xl px-5 py-2.5 leading-tight text-center"
            >
              <span className="block">Yến</span>
              <span className="block">Nhi</span>
            </WashiTape>
          </div>
        </div>

        {/* Clean role subtitle & CTA */}
        <div className="mt-10 sm:mt-12 flex flex-col items-center gap-4">
          <div className="bg-[#F3F2EE]/95 border-2 border-[#1A56B0]/25 px-5 py-2 rounded-full shadow-sm">
            <p className="text-xs sm:text-sm font-extrabold tracking-widest uppercase text-[#1A56B0]">
              {PROFILE.fullName} · {PROFILE.roleBadge}
            </p>
          </div>

          <div className="no-print flex flex-wrap items-center justify-center gap-2.5">
            <a
              href="#intro"
              className="inline-flex items-center gap-2 bg-[#1A56B0] hover:bg-[#14438A] text-white font-bold text-sm px-6 py-2.5 rounded-full shadow-md transition-transform hover:-translate-y-0.5"
            >
              <span>Khám phá hồ sơ</span>
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href={CV_DOWNLOADS[0].filePath}
              download={CV_DOWNLOADS[0].fileName}
              className="inline-flex items-center gap-2 bg-[#B9262B] hover:bg-[#961E22] text-white font-bold text-sm px-5 py-2.5 rounded-full shadow-md transition-transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4" />
              <span>Tải CV (PDF)</span>
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-[#F3F2EE] hover:bg-white text-[#1A56B0] border-2 border-[#1A56B0]/35 font-bold text-sm px-5 py-2.5 rounded-full shadow-sm transition-transform hover:-translate-y-0.5"
            >
              <Mail className="w-4 h-4" />
              <span>Gửi email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
