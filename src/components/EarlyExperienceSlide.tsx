import React from "react";
import { JOB_PHOTOS } from "@/data/portfolio";
import { OwnershipBadge, SlideFrame } from "./Decorations";
import { ScrapbookPhotoCollage } from "./ScrapbookPhotoCollage";

export function EarlyExperienceSlide() {
  const maisonPhotos = JOB_PHOTOS.filter((p) => p.jobId === "maison-de-jane");
  const hutechPhotos = JOB_PHOTOS.filter((p) => p.jobId === "hutech-it");

  return (
    <SlideFrame id="early-exp" pageNumber="08">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          FOUNDATION EXPERIENCE
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          BUILDING SERVICE MINDSET, COORDINATION &amp; EVENT LOGISTICS.
        </p>
      </div>

      {/* Two-column split with sage-green vertical divider matching template Page 9 & 11 */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 relative">
        {/* Column 1: Maison de jane */}
        <div className="flex flex-col justify-between lg:pr-6 lg:border-r-2 lg:border-[#99C280]">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#B9262B]">
              RECEPTION &amp; CUSTOMER OPERATIONS · 06/2023 – 01/2026
            </p>
            <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#1A56B0]">
              Maison de jane — Eyebrows And Lips Studio
            </h3>
            <p className="text-xs font-bold text-[#22252A]/80">
              Receptionist | Nhân viên Lễ tân
            </p>

            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
              <li>
                Tiếp đón khách hàng, cung cấp thông tin rõ ràng và hỗ trợ xuyên
                suốt quá trình sử dụng dịch vụ.
              </li>
              <li>
                Tiếp nhận, cập nhật chính xác thông tin khách hàng, biểu mẫu và
                hồ sơ dịch vụ liên quan.
              </li>
              <li>
                Sắp xếp lịch hẹn, phối hợp hoạt động dịch vụ và đảm bảo quy trình
                tiếp đón diễn ra thuận lợi.
              </li>
              <li>
                Tiếp nhận yêu cầu, bình tĩnh xử lý tình huống phát sinh và phối
                hợp giải quyết vấn đề trong quá trình vận hành.
              </li>
            </ul>
          </div>

          <div className="mt-6 polaroid-card p-3.5">
            <div className="bg-[#FAF7D8]/70 border border-[#99C280]/70 p-3 rounded-xs">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0]">
                Giá trị tích lũy cho HR &amp; Admin
              </p>
              <p className="mt-1 text-xs text-[#22252A] leading-relaxed">
                Rèn luyện sự chỉn chu trong giao tiếp, quản lý lịch hẹn không sai
                sót, lưu trữ hồ sơ khách hàng chính xác và xử lý tình huống bình
                tĩnh.
              </p>
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-extrabold text-xs uppercase text-[#1A56B0]">
                MAISON DE JANE
              </span>
              <div className="flex gap-1">
                <OwnershipBadge level="EXECUTION" />
                <OwnershipBadge level="COORDINATION" />
              </div>
            </div>
          </div>
        </div>

        {/* Column 2: HUTECH Faculty of IT */}
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#B9262B]">
              EVENT OPERATIONS, PG &amp; FACULTY OFFICE · 10/2022 – 06/2024
            </p>
            <h3 className="mt-1.5 text-lg sm:text-xl font-extrabold text-[#1A56B0]">
              Khoa Công nghệ Thông tin – Đại học HUTECH
            </h3>
            <p className="text-xs font-bold text-[#22252A]/80">
              Thành viên Ban Tổ chức Sự kiện, PG &amp; CTV Văn phòng Khoa
            </p>

            <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
              <li>
                <strong>Ban Tổ chức &amp; Điều phối sự kiện:</strong> Tham gia tổ
                chức, chuẩn bị hậu cần, setup không gian, tài liệu, quà tặng và
                vật phẩm sự kiện (backdrop, standee, ấn phẩm truyền thông) cho
                các chương trình lớn của Khoa (HUTECH IT Open Day, HUTECH IT Got
                Talent, chuỗi Hội thảo &amp; Talkshow doanh nghiệp).
              </li>
              <li>
                <strong>Vai trò PG &amp; Tiếp đón đối tác:</strong> Trực tiếp đảm
                nhận vai trò PG/Lễ tân đón tiếp khách mời, diễn giả và đại diện
                doanh nghiệp; hỗ trợ check-in, hướng dẫn người tham gia và duy
                trì hình ảnh chuyên nghiệp xuyên suốt chương trình.
              </li>
              <li>
                <strong>Vận hành hiện trường &amp; Xử lý phát sinh:</strong> Phối
                hợp cùng đội ngũ CTV kiểm soát tiến độ theo kịch bản, phân luồng
                người tham gia và xử lý kịp thời các tình huống phát sinh tại
                điểm tổ chức.
              </li>
              <li>
                <strong>Hỗ trợ hành chính Văn phòng Khoa:</strong> Tiếp nhận
                thông tin, hướng dẫn sinh viên, sắp xếp và lưu trữ hồ sơ, tài
                liệu theo yêu cầu.
              </li>
            </ul>
          </div>

          <div className="mt-6 polaroid-card p-3.5">
            <div className="bg-[#1A56B0]/6 border border-[#1A56B0]/20 p-3 rounded-xs">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0]">
                Giá trị tích lũy cho Office &amp; Event Ops
              </p>
              <p className="mt-1 text-xs text-[#22252A] leading-relaxed">
                Rèn luyện bản lĩnh vận hành sự kiện quy mô lớn, tác phong tiếp
                đón đối tác – doanh nghiệp chuyên nghiệp, khả năng điều phối
                hiện trường và nền tảng hành chính văn phòng bài bản.
              </p>
            </div>
            <div className="mt-2.5 flex items-center justify-between">
              <span className="font-extrabold text-xs uppercase text-[#1A56B0]">
                HUTECH · KHOA CNTT
              </span>
              <div className="flex gap-1">
                <OwnershipBadge level="EXECUTION" />
                <OwnershipBadge level="COORDINATION" />
                <OwnershipBadge level="SUPPORT" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scrapbook Collage 1: Maison de jane Studio (Portrait) */}
      <ScrapbookPhotoCollage
        photos={maisonPhotos}
        orientation="portrait"
        badgeLabel="ẢNH THỰC TẾ · MAISON DE JANE"
        subtitle="Lễ tân & Chăm sóc khách hàng tại studio (bấm ảnh để phóng to & chuyển ảnh)"
      />

      {/* Scrapbook Collage 2: Khoa CNTT HUTECH (Landscape) */}
      <ScrapbookPhotoCollage
        photos={hutechPhotos}
        orientation="landscape"
        accent="red"
        badgeLabel="ẢNH SỰ KIỆN · KHOA CNTT HUTECH"
        subtitle="PG Lễ cắt băng · IT Open Day · Hội thảo doanh nghiệp & Xuân Tình Nguyện (bấm ảnh để phóng to)"
      />
    </SlideFrame>
  );
}
