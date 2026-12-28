"use client";

import React, { useState } from "react";
import { EXPERIENCES } from "@/data/portfolio";
import { OwnershipBadge, SectionPill, SlideFrame } from "./Decorations";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export function ExperienceSlide() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const current =
    EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  return (
    <SlideFrame id="experience" pageNumber="05">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          CAREER EXPERIENCE
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          HANDS-ON JOURNEY ACROSS OFFICE OPS, HR ADMIN, RECEPTION &amp; EVENTS.
        </p>
      </div>

      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Timeline Selector */}
        <div className="lg:col-span-5 space-y-3">
          {EXPERIENCES.map((exp, index) => {
            const isActive = exp.id === current.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelectedId(exp.id)}
                className={`w-full text-left p-4 rounded-sm border-2 transition-all cursor-pointer ${
                  isActive
                    ? "bg-white border-[#1A56B0] shadow-md"
                    : "bg-white/60 border-[#99C280]/70 hover:bg-white hover:border-[#1A56B0]/50"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#B9262B] inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {exp.period}
                  </span>
                  <span className="text-xs font-extrabold text-[#1A56B0]/70">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-1 font-extrabold text-sm sm:text-base text-[#1A56B0]">
                  {exp.company}
                </h3>
                <p className="text-xs font-semibold text-[#22252A]/85">
                  {exp.role}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {exp.levels.map((lvl) => (
                    <OwnershipBadge key={lvl} level={lvl} />
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Detailed Cross-CV Responsibilities Card */}
        <div className="lg:col-span-7 bg-white border-2 border-[#1A56B0]/20 p-5 sm:p-7 shadow-sm rounded-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b-2 border-[#99C280]">
            <div>
              <SectionPill variant="blue">{current.shortName}</SectionPill>
              <h3 className="mt-3 text-lg sm:text-xl font-extrabold text-[#22252A]">
                {current.company}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-[#B9262B] mt-0.5 inline-flex items-center gap-1.5">
                <Briefcase className="w-4 h-4" />
                {current.role} · {current.period}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-sm text-[#22252A]/90 leading-relaxed italic">
            {current.summary}
          </p>

          <ul className="mt-5 space-y-3">
            {current.highlights.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#1A56B0] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm text-[#22252A] leading-relaxed">
                    {item.text}
                  </p>
                  <OwnershipBadge level={item.level} />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-4 border-t border-[#99C280]/70 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0]">
              Công cụ &amp; Mảng chính:
            </span>
            {current.tools.map((tool) => (
              <span
                key={tool}
                className="text-[11px] font-semibold bg-[#F3F2EE] border border-[#1A56B0]/20 px-2.5 py-0.5 rounded-sm"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
