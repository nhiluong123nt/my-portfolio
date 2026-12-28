import React from "react";
import { COMPETENCIES_LEFT, COMPETENCIES_RIGHT } from "@/data/portfolio";
import { SectionPill, SlideFrame } from "./Decorations";

export function CompetenciesSlide() {
  return (
    <SlideFrame id="competencies" pageNumber="04">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          CORE COMPETENCIES
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          ORGANIZING PEOPLE, ASSETS, DATA &amp; WORKPLACE OPERATIONS.
        </p>
      </div>

      {/* Two-column structured matrix matching template Page 5 */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Left Column */}
        <div>
          <SectionPill variant="blue">HR &amp; ADMIN OPERATIONS</SectionPill>
          <div className="mt-5 divide-y-2 divide-[#99C280]">
            {COMPETENCIES_LEFT.map((item) => (
              <div
                key={item.label}
                className="py-3.5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
              >
                <h3
                  className={`sm:col-span-4 font-extrabold text-xs sm:text-sm uppercase tracking-wide ${
                    item.accent === "red" ? "text-[#B9262B]" : "text-[#1A56B0]"
                  }`}
                >
                  {item.label}
                </h3>
                <p className="sm:col-span-8 text-xs sm:text-sm text-[#22252A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column */}
        <div>
          <SectionPill variant="red">TOOLS &amp; COORDINATION</SectionPill>
          <div className="mt-5 divide-y-2 divide-[#99C280]">
            {COMPETENCIES_RIGHT.map((item) => (
              <div
                key={item.label}
                className="py-3.5 first:pt-0 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-start"
              >
                <h3
                  className={`sm:col-span-4 font-extrabold text-xs sm:text-sm uppercase tracking-wide ${
                    item.accent === "red" ? "text-[#B9262B]" : "text-[#1A56B0]"
                  }`}
                >
                  {item.label}
                </h3>
                <p className="sm:col-span-8 text-xs sm:text-sm text-[#22252A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* 10-group summary chip strip from my-info.md */}
          <div className="mt-5 pt-4 border-t-2 border-[#99C280]">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0] mb-2">
              Công cụ &amp; Nền tảng sử dụng
            </p>
            <div className="flex flex-wrap gap-1.5">
              {[
                "Microsoft Excel (MOS 365)",
                "Word & PowerPoint (MOS 365)",
                "Google Sheets / Docs / Drive / Calendar",
                "Canva & Canva AI",
                "ChatGPT & Gemini",
                "Phần mềm chấm công",
              ].map((tool) => (
                <span
                  key={tool}
                  className="text-[11px] font-semibold bg-white border border-[#1A56B0]/25 text-[#22252A] px-2.5 py-1 rounded-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom approach banner matching template Page 5 */}
      <div className="mt-8 pt-5 border-t-2 border-[#99C280]/60 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <SectionPill variant="red" className="shrink-0">
          WORKING STYLE
        </SectionPill>
        <p className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-[#1A56B0]">
          CAREFUL · PROACTIVE · STRUCTURED · COLLABORATIVE · RELIABLE
        </p>
      </div>
    </SlideFrame>
  );
}
