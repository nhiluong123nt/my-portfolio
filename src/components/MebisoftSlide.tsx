import React from "react";
import { JOB_PHOTOS } from "@/data/portfolio";
import { OwnershipBadge, SectionPill, SlideFrame } from "./Decorations";
import { ScrapbookPhotoCollage } from "./ScrapbookPhotoCollage";

const MEBISOFT_CARDS = [
  {
    title: "RECRUITMENT SUPPORT",
    metric: "Đa khối phòng ban",
    detail:
      "Hỗ trợ đăng tin tuyển dụng, tiếp đón ứng viên, điều phối lịch phỏng vấn & cập nhật hồ sơ",
    accent: "blue" as const,
  },
  {
    title: "ONBOARDING SETUP",
    metric: "Đầy đủ ngày đầu",
    detail: "Chỗ ngồi · Thiết bị · Tài khoản · Hồ sơ & thủ tục cho nhân sự mới",
    accent: "red" as const,
  },
  {
    title: "TIMEKEEPING & OT",
    metric: "Hỗ trợ định kỳ",
    detail: "Theo dõi dữ liệu chấm công, phối hợp tổng hợp ngày công/OT & hỗ trợ hệ thống",
    accent: "blue" as const,
  },
  {
    title: "MEETING & OFFICE",
    metric: "Hỗ trợ điều hành",
    detail: "Setup phòng họp, ghi biên bản với Quản lý/Phó GĐ, bàn giao tài sản & thẻ xe",
    accent: "red" as const,
  },
];

export function MebisoftSlide() {
  const mebisoftPhotos = JOB_PHOTOS.filter((p) => p.jobId === "mebisoft");

  return (
    <SlideFrame id="mebisoft" pageNumber="07">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          MEBISOFT SOFTWARE
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          HR INTERN · RECRUITMENT, ONBOARDING, ATTENDANCE &amp; OFFICE SUPPORT (12/2025 – 04/2026).
        </p>
      </div>

      {/* Split layout matching template Page 8 */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <SectionPill variant="blue">RECRUITMENT &amp; ONBOARDING</SectionPill>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
              <li>
                Hỗ trợ đăng tin tuyển dụng đa khối <strong>IT, Sales, Marketing và HR</strong>;
                tiếp đón ứng viên đến văn phòng, sắp xếp &amp; điều phối lịch phỏng
                vấn, hỗ trợ quá trình phỏng vấn và cập nhật hồ sơ tuyển dụng.
              </li>
              <li>
                Phối hợp tiếp nhận nhân sự mới (chỗ ngồi, thiết bị, tài khoản, hồ
                sơ), hỗ trợ thủ tục <strong>nhận việc – nghỉ việc</strong> và tham
                gia hỗ trợ xây dựng quy trình phỏng vấn, onboarding, offboarding
                cùng nội quy văn phòng.
              </li>
            </ul>
          </div>

          <div>
            <SectionPill variant="red">HR ADMIN &amp; INTERNAL OPS</SectionPill>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
              <li>
                Hỗ trợ theo dõi dữ liệu chấm công, phối hợp tổng hợp ngày công và
                OT; hỗ trợ quản trị phần mềm chấm công &amp; hệ thống nội bộ.
              </li>
              <li>
                Theo dõi tài sản, thiết bị và tiện ích văn phòng; bàn giao, thu
                hồi, quản lý thẻ giữ xe và phối hợp với nhà cung cấp, Ban quản lý
                tòa nhà.
              </li>
              <li>
                Chuẩn bị phòng họp, trang thiết bị và ghi nhận nội dung trao đổi
                trong các cuộc họp với Quản lý, Trưởng phòng và Phó Giám đốc.
              </li>
            </ul>
          </div>
        </div>

        {/* Right 2x2 Polaroid Grid matching template Page 8 */}
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MEBISOFT_CARDS.map((card) => (
            <div key={card.title} className="polaroid-card p-3.5 flex flex-col justify-between">
              <div
                className={`p-3.5 rounded-xs border ${
                  card.accent === "blue"
                    ? "bg-[#1A56B0]/6 border-[#1A56B0]/20"
                    : "bg-[#B9262B]/6 border-[#B9262B]/20"
                }`}
              >
                <span
                  className={`inline-block text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 text-white ${
                    card.accent === "blue" ? "bg-[#1A56B0]" : "bg-[#B9262B]"
                  }`}
                >
                  {card.metric}
                </span>
                <p className="mt-2.5 text-xs sm:text-sm text-[#22252A] leading-relaxed font-medium">
                  {card.detail}
                </p>
              </div>
              <p className="mt-3 text-center font-extrabold text-xs tracking-wider uppercase text-[#1A56B0]">
                {card.title}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 pt-3 border-t border-[#99C280]/70 flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-bold text-[#22252A]/75 mr-1">
          Phạm vi vai trò:
        </span>
        <OwnershipBadge level="EXECUTION" />
        <OwnershipBadge level="COORDINATION" />
        <OwnershipBadge level="SUPPORT" />
      </div>

      {/* Scrapbook Collage: Mebisoft Real Photos */}
      <ScrapbookPhotoCollage
        photos={mebisoftPhotos}
        orientation="landscape"
        accent="red"
        badgeLabel="HOẠT ĐỘNG TẠI MEBISOFT"
        subtitle="Job Fair · Onboarding nội bộ · Team HR – Admin & Gắn kết (bấm ảnh để phóng to)"
      />
    </SlideFrame>
  );
}
