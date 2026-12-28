import React from "react";
import { PROFILE } from "@/data/portfolio";
import { BlueStar, SectionPill, SlideFrame, WashiTape } from "./Decorations";

export function AboutSlide() {
  return (
    <SlideFrame id="about" pageNumber="02">
      <BlueStar className="w-5 h-5 absolute top-8 left-6 hidden sm:block" />
      <BlueStar className="w-6 h-6 absolute top-10 right-10 hidden sm:block rotate-12" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left column: Heading + Bio + Verified Metrics */}
        <div className="lg:col-span-5 space-y-4">
          <div>
            <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
              ABOUT ME
            </h2>
            <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wide uppercase">
              {PROFILE.aboutSubtitle}
            </p>
          </div>

          <div className="space-y-3.5 text-sm leading-relaxed text-[#22252A]">
            {PROFILE.aboutParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          <div className="pt-3 border-t-2 border-[#1A56B0] grid grid-cols-3 gap-3 items-center">
            <div>
              <span className="inline-block bg-[#1A56B0] text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider">
                GPA HUTECH
              </span>
              <p className="mt-1 text-xl sm:text-2xl font-extrabold text-[#1A56B0]">
                3.20<span className="text-xs font-bold">/4.0</span>
              </p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-extrabold text-[#B9262B]">
                8.6/10
              </p>
              <p className="text-[11px] font-semibold text-[#22252A]/80">
                HCNS Giỏi · VinaTrain
              </p>
            </div>
            <div>
              <p className="text-lg sm:text-xl font-extrabold text-[#B9262B]">
                10 CERTS
              </p>
              <p className="text-[11px] font-semibold text-[#22252A]/80">
                HR · MOS · PM · B1
              </p>
            </div>
          </div>
        </div>

        {/* Center column: Tilted visual card with tape badges (matches template Page 3) */}
        <div className="lg:col-span-3 flex justify-center py-4">
          <div className="relative w-56 sm:w-60">
            <div className="absolute -top-3 right-0 -rotate-4 z-20">
              <WashiTape variant="yellow" className="text-xs px-4 py-1.5">
                PROACTIVE
              </WashiTape>
            </div>

            <div className="bg-white p-2.5 shadow-lg -rotate-2 border border-black/10">
              <div className="aspect-[3/4] w-full bg-[#E8E6DF] overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PROFILE.portraits.about}
                  alt={PROFILE.fullName}
                  style={{ objectPosition: "50% 32%" }}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1A56B0]/90 via-[#1A56B0]/55 to-transparent p-3 text-white">
                  <p className="text-[11px] font-bold uppercase tracking-wider">
                    IT Background × HR Admin
                  </p>
                  <p className="text-[10px] opacity-90">
                    Hệ thống hóa dữ liệu &amp; Vận hành thực tế
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-3 -left-4 rotate-5 z-20">
              <WashiTape variant="yellow" className="text-xs px-4 py-1.5">
                MULTI-TASK
              </WashiTape>
            </div>
          </div>
        </div>

        {/* Right column: Strengths + Career Direction */}
        <div className="lg:col-span-4 space-y-5">
          <div>
            <SectionPill variant="blue">STRENGTHS</SectionPill>
            <div className="mt-4 space-y-4">
              {PROFILE.strengths.map((item, idx) => (
                <div
                  key={item.title}
                  className={
                    idx < PROFILE.strengths.length - 1
                      ? "pb-3.5 border-b-2 border-[#99C280]"
                      : ""
                  }
                >
                  <h3 className="text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#1A56B0]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-[#22252A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <SectionPill variant="red">CAREER DIRECTION</SectionPill>
            <p className="mt-3 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-[#1A56B0] leading-relaxed">
              {PROFILE.careerDirectionFlow}
            </p>
            <p className="mt-2 text-xs sm:text-sm text-[#22252A] leading-relaxed">
              {PROFILE.careerDirectionStatement}
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
