"use client";

import React, { useState } from "react";
import { CASE_STUDIES, type CaseStudyItem } from "@/data/portfolio";
import { SectionPill, SlideFrame } from "./Decorations";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";

export function CaseStudiesSlide() {
  const [activeCase, setActiveCase] = useState<CaseStudyItem | null>(null);

  return (
    <SlideFrame id="case-studies" pageNumber="09">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          CASE STUDIES
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          HOW I APPLY DATA, STRUCTURE &amp; COORDINATION TO REAL OPERATIONAL WORK.
        </p>
      </div>

      {/* 3-column layout matching template Page 11 */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CASE_STUDIES.map((cs, index) => (
          <article
            key={cs.id}
            className={`flex flex-col justify-between bg-white border-2 border-[#1A56B0]/15 p-5 shadow-sm rounded-sm hover:border-[#1A56B0] transition-colors ${
              index < CASE_STUDIES.length - 1 ? "" : ""
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#B9262B] text-white px-2.5 py-1">
                  {cs.tag}
                </span>
                <span className="text-[11px] font-bold text-[#1A56B0]">
                  {cs.period}
                </span>
              </div>

              <h3 className="mt-3 text-base sm:text-lg font-extrabold text-[#1A56B0] leading-snug">
                {cs.title}
              </h3>
              <p className="mt-1 text-xs font-bold text-[#22252A]/75">
                {cs.organization} · {cs.roleLevel}
              </p>

              <p className="mt-3 text-xs sm:text-sm text-[#22252A] leading-relaxed">
                {cs.summary}
              </p>

              <div className="mt-4 pt-3 border-t border-[#99C280]/70 space-y-2">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B9262B]">
                  Hành động chính
                </p>
                <ul className="space-y-1.5 text-xs text-[#22252A]/90 list-disc pl-4 leading-relaxed">
                  {cs.actions.slice(0, 2).map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#99C280]/60 flex items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1">
                {cs.tools.slice(0, 2).map((t) => (
                  <span
                    key={t}
                    className="text-[10px] font-semibold bg-[#F3F2EE] px-2 py-0.5 rounded-sm text-[#22252A]"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setActiveCase(cs)}
                className="no-print inline-flex items-center gap-1 text-xs font-extrabold text-[#1A56B0] hover:text-[#B9262B] cursor-pointer shrink-0"
              >
                <span>Xem chi tiết</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Case Study Storytelling Modal */}
      {activeCase && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          className="no-print fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveCase(null)}
        >
          <div
            className="paper-sheet max-w-2xl w-full max-h-[88vh] overflow-y-auto rounded-sm p-6 sm:p-8 relative border-2 border-[#1A56B0]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveCase(null)}
              aria-label="Đóng chi tiết Case Study"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#1A56B0]/30 flex items-center justify-center text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <SectionPill variant="red">{activeCase.tag}</SectionPill>
            <h3
              id="case-modal-title"
              className="mt-3 text-xl sm:text-2xl font-extrabold text-[#1A56B0] pr-8"
            >
              {activeCase.title}
            </h3>
            <p className="mt-1 text-xs sm:text-sm font-bold text-[#22252A]/75">
              {activeCase.organization} · {activeCase.period} ·{" "}
              <span className="text-[#B9262B]">{activeCase.roleLevel}</span>
            </p>

            <div className="mt-5 space-y-4 text-xs sm:text-sm text-[#22252A] leading-relaxed">
              <div className="bg-white p-4 rounded-sm border-l-4 border-[#1A56B0]">
                <p className="font-extrabold uppercase text-[11px] tracking-wider text-[#1A56B0]">
                  1. Bối cảnh &amp; Bài toán thực tế
                </p>
                <p className="mt-1.5">{activeCase.context}</p>
                <p className="mt-1.5 text-[#22252A]/85">{activeCase.problem}</p>
              </div>

              <div className="bg-white p-4 rounded-sm border-l-4 border-[#B9262B]">
                <p className="font-extrabold uppercase text-[11px] tracking-wider text-[#B9262B]">
                  2. Cách triển khai &amp; Hành động thực tế
                </p>
                <ul className="mt-2 space-y-2">
                  {activeCase.actions.map((act, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1A56B0] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-4 rounded-sm border-l-4 border-[#99C280]">
                <p className="font-extrabold uppercase text-[11px] tracking-wider text-[#2F5B25]">
                  3. Kết quả &amp; Bài học đúc kết
                </p>
                <p className="mt-1.5">
                  <strong>Kết quả:</strong> {activeCase.outcome}
                </p>
                <p className="mt-1.5">
                  <strong>Bài học:</strong> {activeCase.lesson}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeCase.tools.map((tool) => (
                  <span
                    key={tool}
                    className="text-xs font-bold bg-[#1A56B0]/10 text-[#1A56B0] px-2.5 py-1 rounded-sm"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </SlideFrame>
  );
}
