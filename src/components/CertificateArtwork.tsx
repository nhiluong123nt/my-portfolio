import React from "react";
import type { CertificateItem } from "@/data/portfolio";

export function CertificateArtwork({
  cert,
  large = false,
}: {
  cert: CertificateItem;
  large?: boolean;
}) {
  if (cert.id === "vinatrain-hr") {
    return (
      <div className="w-full h-full bg-[#FFFDF7] border-[4px] border-double border-[#D4A64A] p-2.5 sm:p-4 flex flex-col justify-between text-center relative overflow-hidden select-none">
        <div className="flex items-center justify-between text-left border-b border-[#D4A64A]/40 pb-1.5">
          <div>
            <p
              className={`font-extrabold text-[#333] uppercase tracking-wider ${
                large ? "text-xs" : "text-[6.5px]"
              }`}
            >
              CÔNG TY TNHH VINATRAIN VIỆT NAM
            </p>
            <p
              className={`text-[#666] ${
                large ? "text-[10px]" : "text-[5.5px]"
              }`}
            >
              Thông tư 43/2015/BLĐTBXH · 53 tiết
            </p>
          </div>
          <span
            className={`bg-[#B9262B] text-white font-extrabold rounded-xs px-1.5 py-0.5 shrink-0 ${
              large ? "text-xs" : "text-[7px]"
            }`}
          >
            GIỎI · 8.6/10
          </span>
        </div>

        <div className="my-auto py-1">
          <p
            className={`font-extrabold text-[#B9262B] uppercase tracking-wide ${
              large ? "text-xl sm:text-2xl" : "text-[10px]"
            }`}
          >
            CHỨNG NHẬN ĐÀO TẠO
          </p>
          <p
            className={`font-bold text-[#1A1D21] mt-0.5 ${
              large ? "text-lg" : "text-[9px]"
            }`}
          >
            Lương Thị Yến Nhi
          </p>
          <p
            className={`font-extrabold text-[#1A56B0] uppercase mt-1 ${
              large ? "text-base sm:text-lg" : "text-[9px]"
            }`}
          >
            HÀNH CHÍNH NHÂN SỰ
          </p>
          <p
            className={`text-[#555] ${
              large ? "text-xs mt-0.5" : "text-[6.5px]"
            }`}
          >
            Human Resource Administration
          </p>

          {large && (
            <div className="mt-3 grid grid-cols-2 gap-1.5 max-w-md mx-auto text-[11px] bg-white border border-[#D4A64A]/40 p-2.5 rounded-xs text-left">
              <span>• Tuyển Dụng &amp; Đào Tạo: <strong className="text-[#B9262B]">10/10</strong></span>
              <span>• Bảo Hiểm Xã Hội: <strong>8.5/10</strong></span>
              <span>• Hợp Đồng Lao Động: <strong>8.5/10</strong></span>
              <span>• Tiền Lương, Thuế TNCN: <strong>8.5/10</strong></span>
            </div>
          )}
        </div>

        <div
          className={`flex items-center justify-between text-[#444] border-t border-[#D4A64A]/40 pt-1 ${
            large ? "text-[11px]" : "text-[6.5px]"
          }`}
        >
          <span>Số hiệu: <strong>{cert.credentialId}</strong></span>
          <span>Hà Nội, {cert.date}</span>
        </div>
      </div>
    );
  }

  if (cert.id === "hutech-b1") {
    return (
      <div className="w-full h-full bg-[#FAF8EE] border-[4px] border-double border-[#B8B872] p-2.5 sm:p-4 flex flex-col justify-between text-center relative overflow-hidden select-none">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span
              className={`bg-[#1A56B0] text-white font-extrabold px-1.5 py-0.5 rounded-xs ${
                large ? "text-xs" : "text-[7px]"
              }`}
            >
              HUTECH
            </span>
            <span
              className={`text-[#666] font-semibold ${
                large ? "text-xs" : "text-[6px]"
              }`}
            >
              University of Technology
            </span>
          </div>
          <span
            className={`bg-[#1A56B0]/10 text-[#1A56B0] font-extrabold px-1.5 py-0.5 rounded-xs ${
              large ? "text-xs" : "text-[7px]"
            }`}
          >
            CEF B1
          </span>
        </div>

        <div className="my-auto py-1">
          <p
            className={`font-serif font-bold text-[#9E2A2B] ${
              large ? "text-xl sm:text-2xl" : "text-[10px]"
            }`}
          >
            Certificate of English Proficiency
          </p>
          <p
            className={`font-extrabold text-[#1A1D21] uppercase tracking-wide mt-1 ${
              large ? "text-lg sm:text-xl" : "text-[10px]"
            }`}
          >
            LUONG THI YEN NHI
          </p>
          <p
            className={`font-bold text-[#1A56B0] mt-1 ${
              large ? "text-base" : "text-[8.5px]"
            }`}
          >
            General English Test at Intermediate Level
          </p>
          <p
            className={`text-[#444] mt-0.5 ${
              large ? "text-xs" : "text-[6.5px]"
            }`}
          >
            In compliance with CEF Level B1
          </p>
        </div>

        <div
          className={`flex items-center justify-between text-[#444] border-t border-[#B8B872]/50 pt-1 ${
            large ? "text-[11px]" : "text-[6.5px]"
          }`}
        >
          <span>No: <strong>{cert.credentialId}</strong></span>
          <span>Issued: {cert.date}</span>
        </div>
      </div>
    );
  }

  if (cert.category === "MOS 365") {
    const isAssociateBundle = cert.id === "mos-associate";
    return (
      <div className="w-full h-full bg-white flex flex-col justify-between overflow-hidden select-none text-left">
        {/* Top Navy Microsoft Banner */}
        <div className="bg-[#1F3A68] text-white px-3 py-2 flex items-center gap-2.5 relative">
          <div className="bg-[#D93D26] text-white text-[7px] font-extrabold uppercase px-1.5 py-1 rounded-b-sm tracking-tighter shrink-0">
            MOS
          </div>
          <span
            className={`font-light tracking-wide truncate ${
              large ? "text-base sm:text-xl" : "text-[10px] sm:text-xs"
            }`}
          >
            Microsoft Office Specialist
          </span>
        </div>

        {/* Main Certificate Body */}
        <div
          className={`flex-1 flex justify-between gap-2 bg-gradient-to-br from-white via-white to-[#FBF3EF] ${
            large ? "p-6 sm:p-8" : "p-3"
          }`}
        >
          <div className="flex flex-col justify-between flex-1 min-w-0">
            <div>
              <p
                className={`font-normal text-[#C84A32] truncate ${
                  large ? "text-xl sm:text-2xl" : "text-[11px] sm:text-xs"
                }`}
              >
                Luong Thi Yen Nhi
              </p>
              <p
                className={`text-[#555] ${
                  large ? "text-xs mt-1" : "text-[7px] mt-0.5"
                }`}
              >
                has successfully completed the requirements to be recognized as a
              </p>
              <p
                className={`font-bold text-[#1A1D21] leading-tight ${
                  large ? "text-lg sm:text-2xl mt-2" : "text-[10px] sm:text-[11px] mt-1"
                }`}
              >
                {cert.shortTitle}
              </p>
              <p
                className={`font-semibold text-[#333] ${
                  large ? "text-sm sm:text-base" : "text-[9px]"
                }`}
              >
                Microsoft 365 Apps
              </p>
              {isAssociateBundle && large && (
                <p className="mt-2 pt-2 border-t border-black/10 text-xs text-[#444]">
                  Word Associate · Excel Associate · PowerPoint Associate
                </p>
              )}
            </div>

            <div
              className={`pt-2 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[#333] ${
                large ? "text-xs" : "text-[7px]"
              }`}
            >
              <span>
                <strong>Date:</strong> {cert.date}
              </span>
              {cert.credentialId && (
                <span>
                  <strong>Code:</strong> {cert.credentialId}
                </span>
              )}
              {large && (
                <span className="text-[#1F3A68] font-semibold">
                  verify.certiport.com
                </span>
              )}
            </div>
          </div>

          {/* Right Microsoft Brand Column */}
          <div className="flex flex-col items-end justify-between shrink-0">
            <div className="flex items-center gap-1">
              <div className="grid grid-cols-2 gap-[1.5px] w-3.5 h-3.5">
                <span className="bg-[#F25022] block" />
                <span className="bg-[#7FBA00] block" />
                <span className="bg-[#00A4EF] block" />
                <span className="bg-[#FFB900] block" />
              </div>
              <span
                className={`font-semibold text-[#666] ${
                  large ? "text-sm" : "text-[9px]"
                }`}
              >
                Microsoft
              </span>
            </div>
            <div className="bg-[#D93D26] text-white px-2 py-1 rounded-xs text-right">
              <p className={large ? "text-[10px] font-bold" : "text-[6px] font-bold"}>
                Satya Nadella
              </p>
              <p className={large ? "text-[8px] opacity-90" : "text-[5px] opacity-90"}>
                Chief Executive Officer
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Navy Bar */}
        <div className="h-2 bg-[#1F3A68]" />
      </div>
    );
  }

  if (cert.category === "Project Management") {
    return (
      <div className="w-full h-full bg-white border-[3px] border-[#1A56B0]/30 p-3 sm:p-5 flex flex-col justify-between text-center relative overflow-hidden select-none">
        <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full bg-[#00C853]/20" />
        <div className="absolute -bottom-6 -left-6 w-20 h-20 rounded-full bg-[#1A56B0]/20" />

        <div className="relative z-10 flex items-center justify-center gap-2">
          <span
            className={`font-extrabold text-[#1A56B0] tracking-wider ${
              large ? "text-lg" : "text-[10px]"
            }`}
          >
            SEONGON
          </span>
          <span className="text-black/25">|</span>
          <span
            className={`font-semibold text-[#4285F4] ${
              large ? "text-sm" : "text-[8px]"
            }`}
          >
            Google Partner
          </span>
        </div>

        <div className="relative z-10 my-auto py-1">
          <p
            className={`font-extrabold text-[#1A56B0] uppercase tracking-wider ${
              large ? "text-2xl" : "text-xs"
            }`}
          >
            CHỨNG NHẬN
          </p>
          <p
            className={`font-script text-[#22252A] mt-0.5 ${
              large ? "text-3xl" : "text-sm"
            }`}
          >
            Lương Thị Yến Nhi
          </p>
          <p className="text-[#F5B014] tracking-widest text-[9px] sm:text-xs">
            ★★★★★
          </p>
          <p
            className={`font-extrabold text-[#1A56B0] uppercase leading-tight mt-1 ${
              large ? "text-lg" : "text-[9px]"
            }`}
          >
            KHÓA ĐÀO TẠO QUẢN LÝ DỰ ÁN CƠ BẢN
          </p>
          <p
            className={`text-[#444] mt-0.5 ${
              large ? "text-xs" : "text-[7px]"
            }`}
          >
            Ngày hoàn thành: {cert.date}
          </p>
        </div>

        <div className="relative z-10 flex justify-end">
          <span
            className={`inline-block border border-[#B9262B] text-[#B9262B] rounded-full px-2 py-0.5 font-bold uppercase ${
              large ? "text-[10px]" : "text-[6px]"
            }`}
          >
            SEONGON · ĐÃ XÁC THỰC
          </span>
        </div>
      </div>
    );
  }

  // Canva Academy for SMEs x SIHUB
  const gradientMap: Record<string, string> = {
    "canva-ai": "from-[#00B4D8] via-[#48CAE4] to-[#0096C7]",
    "canva-brand": "from-[#5E60CE] via-[#6930C3] to-[#4EA8DE]",
    "canva-social": "from-[#C77DFF] via-[#E040FB] to-[#7B2CBF]",
  };
  const bgGradient =
    gradientMap[cert.id] ?? "from-[#5E60CE] via-[#48CAE4] to-[#0096C7]";

  return (
    <div
      className={`w-full h-full bg-gradient-to-r ${bgGradient} p-2 sm:p-3 flex items-center justify-center select-none`}
    >
      <div
        className={`w-full h-full bg-white rounded-xs flex flex-col justify-between text-center ${
          large ? "p-6 sm:p-8" : "p-2.5"
        }`}
      >
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          <span
            className={`font-bold text-[#00C4CC] ${
              large ? "text-base" : "text-[9px]"
            }`}
          >
            Canva
          </span>
          <span
            className={`font-semibold text-[#222] ${
              large ? "text-sm" : "text-[8px]"
            }`}
          >
            Academy For SMEs × SIHUB
          </span>
        </div>

        <div className="my-auto py-1">
          <span
            className={`inline-block bg-black text-white rounded-full font-semibold ${
              large ? "text-xs px-3 py-1" : "text-[6px] px-2 py-0.5"
            }`}
          >
            Certificate of Completion
          </span>
          <p
            className={`font-light text-[#111] mt-1 ${
              large ? "text-2xl" : "text-[10px]"
            }`}
          >
            Giấy Chứng Nhận
          </p>
          <p
            className={`font-extrabold text-[#4353FF] ${
              large ? "text-2xl mt-0.5" : "text-[11px]"
            }`}
          >
            Lương Thị Yến Nhi
          </p>
          <div className="w-2/3 mx-auto h-[1.5px] bg-[#4353FF]/50 my-1.5" />
          <p
            className={`font-bold text-[#333] leading-snug ${
              large ? "text-base" : "text-[8px]"
            }`}
          >
            {cert.title}
          </p>
        </div>

        <p
          className={`text-left text-[#666] font-mono truncate ${
            large ? "text-[11px]" : "text-[6px]"
          }`}
        >
          {cert.credentialId}
        </p>
      </div>
    </div>
  );
}
