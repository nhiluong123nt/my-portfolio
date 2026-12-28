import React from "react";
import { HOW_I_WORK } from "@/data/portfolio";
import { BlueStar, SlideFrame } from "./Decorations";

export function HowIWorkSlide() {
  return (
    <SlideFrame id="how-i-work" pageNumber="03">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          HOW I WORK
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          FROM DAILY REQUESTS TO STRUCTURED, TRACKABLE OPERATIONS.
        </p>
        <p className="mt-3 text-sm sm:text-base text-[#22252A] max-w-3xl leading-relaxed">
          Mỗi đầu việc hành chính và nhân sự đều bắt đầu từ việc nắm rõ yêu cầu,
          hệ thống hóa thông tin thành bảng theo dõi và phối hợp sát sao đến khi
          hoàn tất.
        </p>
      </div>

      {/* 6-step grid matching template Page 4 */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
        {HOW_I_WORK.map((step) => {
          const isBlue = step.accent === "blue";
          const colorClass = isBlue ? "text-[#1A56B0]" : "text-[#B9262B]";
          const starColor = isBlue ? "#1A56B0" : "#B9262B";
          return (
            <div
              key={step.number}
              className="pb-5 border-b-2 border-[#99C280] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <BlueStar className="w-5 h-5 shrink-0" color={starColor} />
                  <h3
                    className={`font-extrabold text-base sm:text-lg tracking-wide uppercase ${colorClass}`}
                  >
                    {step.number} {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm font-bold text-[#22252A]">
                  {step.keywords}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#22252A]/90 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom flow strip */}
      <div className="mt-8 pt-2 flex items-center justify-between gap-4">
        <p className="text-[#1A56B0] font-extrabold tracking-wider uppercase text-xs sm:text-sm text-center flex-1">
          REQUEST → STRUCTURE → SCHEDULE → COORDINATE → EXECUTE → IMPROVE
        </p>
        <BlueStar className="w-8 h-8 shrink-0 hidden sm:block" />
      </div>
    </SlideFrame>
  );
}
