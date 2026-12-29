import React from "react";
import { OwnershipBadge, SectionPill, SlideFrame } from "./Decorations";

const OPS_CARDS = [
  {
    caption: "SHOWROOM TRACKER",
    subtitle: "Google Sheets · Minh họa ẩn danh",
    rows: [
      { col1: "Kệ A1 · Brand A", col2: "Trưng bày", status: "OK" },
      { col1: "Kệ B2 · Brand B", col2: "Mượn Live", status: "LIVE" },
      { col1: "Kho C1 · Sample", col2: "Đã kiểm kê", status: "OK" },
    ],
  },
  {
    caption: "ASSET & INVENTORY",
    subtitle: "Nhập kho · Mượn – Trả · Kiểm kê",
    rows: [
      { col1: "Đèn Studio #04", col2: "Phòng Live 1", status: "ACTIVE" },
      { col1: "Micro không dây", col2: "Đã bàn giao", status: "OK" },
      { col1: "Vật tư văn phòng", col2: "Bổ sung định kỳ", status: "SYNC" },
    ],
  },
  {
    caption: "LIVESTREAM SCHEDULE",
    subtitle: "Điều phối ca Live & Hot Live",
    rows: [
      { col1: "Ca Sáng 09:00", col2: "Phòng 1 · Host A", status: "READY" },
      { col1: "Hot Live 14:00", col2: "Phòng 2 · Host B", status: "LIVE" },
      { col1: "Ca Tối 19:30", col2: "Setup thiết bị", status: "PLAN" },
    ],
  },
  {
    caption: "OFFICE & VENDORS",
    subtitle: "BQL Tòa nhà · Onboarding · Hồ sơ",
    rows: [
      { col1: "Bảo trì & Vệ sinh", col2: "Phối hợp NCC", status: "DONE" },
      { col1: "Onboarding mới", col2: "Chỗ ngồi & TB", status: "READY" },
      { col1: "Thông báo nội bộ", col2: "Biểu mẫu & SOP", status: "SENT" },
    ],
  },
];

export function InsideBridgeSlide() {
  return (
    <SlideFrame id="inside-bridge" pageNumber="06">
      <div>
        <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
          INSIDE BRIDGE VN
        </h2>
        <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
          ADMIN OPERATIONS (FRESHER: 11–12/2026 | INTERN: 08–11/2026) · OFFICE, SHOWROOM &amp; LIVESTREAM OPS.
        </p>
      </div>

      {/* Two-column breakdown matching template Page 7 */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-7">
        <div>
          <SectionPill variant="blue">OFFICE &amp; SHOWROOM OPS</SectionPill>
          <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#1A56B0]">
            COORDINATION · ASSET TRACKING · DATA MANAGEMENT
          </p>
          <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
            <li>
              Điều phối hoạt động hành chính – vận hành văn phòng, showroom và
              không gian làm việc; tiếp nhận và theo dõi xử lý yêu cầu nội bộ từ
              các phòng ban.
            </li>
            <li>
              Cập nhật và theo dõi số liệu hàng hóa, thương hiệu, sản phẩm, vị
              trí trưng bày tại showroom trên biểu mẫu <strong>Google Sheets</strong>{" "}
              có sẵn (ứng dụng AI hỗ trợ xử lý bảng biểu &amp; soạn thảo).
            </li>
            <li>
              Quản lý tài sản, trang thiết bị và vật tư văn phòng: cập nhật nhập
              kho, cấp phát, mượn – trả, điều chuyển, kiểm kê và tình trạng sử
              dụng.
            </li>
          </ul>
        </div>

        <div>
          <SectionPill variant="red">LIVESTREAM &amp; INTERNAL SUPPORT</SectionPill>
          <p className="mt-3 text-xs font-extrabold uppercase tracking-wider text-[#1A56B0]">
            SCHEDULING · VENDORS · ONBOARDING · DOCUMENTATION
          </p>
          <ul className="mt-3 space-y-2.5 text-xs sm:text-sm text-[#22252A] list-disc pl-5 leading-relaxed">
            <li>
              Điều phối lịch làm việc, các ca livestream và Hot Live; sắp xếp khu
              vực/phòng livestream và phối hợp trực tiếp với Live Streamer/Host.
            </li>
            <li>
              Thực hiện quy trình <strong>thu mua vật tư/thiết bị</strong> và đề
              nghị thanh toán chi phí vận hành; làm việc với nhà cung cấp và Ban
              quản lý tòa nhà về vệ sinh, bảo trì, sửa chữa, đồng thời tham gia
              góp ý chỉnh sửa quy trình vận hành.
            </li>
            <li>
              Hỗ trợ onboarding (chỗ ngồi, thiết bị, điều kiện làm việc); cập
              nhật hồ sơ, biểu mẫu, soạn thảo thông báo, hướng dẫn nội bộ và phối
              hợp tổ chức sự kiện nội bộ.
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Polaroid Cards matching template Page 7 */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {OPS_CARDS.map((card) => (
          <div key={card.caption} className="polaroid-card p-3 flex flex-col">
            <div className="bg-[#F8F9FB] border border-[#1A56B0]/15 p-3 rounded-xs flex-1">
              <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-[#99C280]/70">
                <span className="text-[10px] font-extrabold text-[#1A56B0] uppercase">
                  {card.subtitle}
                </span>
              </div>
              <div className="space-y-1.5">
                {card.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-[11px] bg-white px-2 py-1 rounded border border-black/5"
                  >
                    <span className="font-semibold text-[#22252A] truncate pr-1">
                      {row.col1}
                    </span>
                    <span className="text-[10px] font-bold text-[#1A56B0] shrink-0">
                      {row.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p className="mt-3 text-center font-extrabold text-xs tracking-wider uppercase text-[#1A56B0]">
              {card.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#22252A]/75">
        <div className="flex items-center gap-1.5">
          <OwnershipBadge level="EXECUTION" />
          <OwnershipBadge level="COORDINATION" />
          <OwnershipBadge level="SUPPORT" />
        </div>
        <span>
          * Các bảng mô phỏng trên dùng dữ liệu giả lập nhằm bảo mật thông tin nội
          bộ doanh nghiệp.
        </span>
      </div>
    </SlideFrame>
  );
}
