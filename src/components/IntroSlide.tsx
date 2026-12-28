import React from "react";
import { PROFILE } from "@/data/portfolio";
import { BlueStar, SlideFrame, WashiTape } from "./Decorations";

export function IntroSlide() {
  return (
    <SlideFrame id="intro" pageNumber="01">
      {/* Top-left tilted 2026 tape */}
      <div className="absolute -top-2 -left-1 -rotate-8 z-10">
        <WashiTape variant="beige" className="text-lg sm:text-xl px-5 py-2">
          {PROFILE.year}
        </WashiTape>
      </div>

      <BlueStar className="w-9 h-9 absolute top-14 left-6 hidden sm:block -rotate-6" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center pt-6 sm:pt-4">
        {/* Left Identity Column */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
          <h2 className="outlined-title text-4xl sm:text-5xl xl:text-[58px] uppercase">
            {PROFILE.displayName}
          </h2>

          <p className="mt-5 text-[#B9262B] font-extrabold tracking-widest uppercase text-xs sm:text-sm md:text-base">
            {PROFILE.roleBadge}
          </p>

          <div className="mt-5 space-y-1.5 text-[#22252A] font-bold text-base sm:text-lg md:text-xl leading-snug">
            <p>{PROFILE.pillarsLine1}</p>
            <p>{PROFILE.pillarsLine2}</p>
          </div>

          <p className="mt-6 text-[#1A56B0] font-extrabold tracking-wider uppercase text-xs sm:text-sm">
            {PROFILE.flowLine}
          </p>

          {/* Compact quick facts bar */}
          <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold text-[#22252A]/85">
            <span className="bg-white/85 border border-[#99C280] px-3 py-1.5 rounded-sm">
              HUTECH · CNTT (GPA 3.20/4.0)
            </span>
            <span className="bg-white/85 border border-[#99C280] px-3 py-1.5 rounded-sm">
              {PROFILE.location}
            </span>
            <span className="bg-white/85 border border-[#99C280] px-3 py-1.5 rounded-sm">
              VinaTrain HR (Giỏi) · MOS 365 · SEONGON PM
            </span>
          </div>
        </div>

        {/* Right Portrait Photo with tilted tapes (matches template Page 2) */}
        <div className="lg:col-span-5 flex justify-center relative py-4">
          <div className="relative w-64 sm:w-72 md:w-80">
            <BlueStar className="w-7 h-7 absolute -top-4 -right-3 z-20 rotate-12" />
            <BlueStar className="w-8 h-8 absolute -bottom-5 right-6 z-20 -rotate-12" />

            {/* Top-left crimson tape */}
            <div className="absolute -top-3 -left-2 sm:-left-5 -rotate-12 sm:-rotate-18 z-20">
              <WashiTape variant="red" className="text-[11px] sm:text-sm px-3 sm:px-4 py-1 sm:py-1.5">
                SYSTEMATIC
              </WashiTape>
            </div>

            {/* Portrait frame */}
            <div className="bg-white p-3 shadow-xl rotate-2 border border-black/10">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#E8E6DF] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.avatarPath}
                  alt={`Chân dung ${PROFILE.fullName}`}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Bottom-left yellow tape */}
            <div className="absolute bottom-3 -left-2 sm:-left-7 -rotate-6 z-20">
              <WashiTape variant="yellow" className="text-[11px] sm:text-xs px-3 sm:px-4 py-1 sm:py-1.5">
                DETAIL-ORIENTED
              </WashiTape>
            </div>

            {/* Bottom-right yellow tape */}
            <div className="absolute bottom-9 -right-2 sm:-right-6 rotate-6 sm:rotate-8 z-20">
              <WashiTape variant="yellow" className="text-[11px] sm:text-xs px-3 sm:px-4 py-1 sm:py-1.5">
                COORDINATION
              </WashiTape>
            </div>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
