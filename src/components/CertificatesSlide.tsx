"use client";

import React, { useState } from "react";
import {
  ADDITIONAL_CREDENTIALS,
  PROFILE,
  VERIFIED_CERTIFICATES,
  type CertificateItem,
} from "@/data/portfolio";
import { CertificateArtwork } from "./CertificateArtwork";
import { SectionPill, SlideFrame } from "./Decorations";
import {
  Award,
  CheckCircle2,
  ExternalLink,
  FileText,
  GraduationCap,
  ShieldCheck,
  X,
  ZoomIn,
} from "lucide-react";

type FilterCategory =
  | "Tất cả"
  | "HR & Ngoại ngữ"
  | "MOS 365"
  | "Project Management"
  | "Canva & Digital";

const CATEGORIES: FilterCategory[] = [
  "Tất cả",
  "HR & Ngoại ngữ",
  "MOS 365",
  "Project Management",
  "Canva & Digital",
];

export function CertificatesSlide() {
  const [filter, setFilter] = useState<FilterCategory>("Tất cả");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  const visibleCerts =
    filter === "Tất cả"
      ? VERIFIED_CERTIFICATES
      : VERIFIED_CERTIFICATES.filter((c) => c.category === filter);

  return (
    <SlideFrame id="certificates" pageNumber="10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="outlined-title text-4xl sm:text-5xl uppercase">
            EDUCATION &amp; CERTIFICATES
          </h2>
          <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            ACADEMIC FOUNDATION &amp; 10 VERIFIED CREDENTIALS (BẤM VÀO CHỨNG CHỈ ĐỂ XEM CHI TIẾT).
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="no-print flex flex-wrap gap-1.5">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 text-xs font-bold rounded-full border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1A56B0] text-white border-[#1A56B0]"
                    : "bg-white text-[#22252A] border-[#1A56B0]/25 hover:border-[#1A56B0]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Education Banner Card */}
      <div className="mt-6 bg-white border-2 border-[#1A56B0]/25 p-4 sm:p-5 rounded-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="w-11 h-11 rounded-sm bg-[#1A56B0] text-white flex items-center justify-center shrink-0">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#B9262B]">
              HỌC VẤN · {PROFILE.education.period}
            </p>
            <h3 className="text-base sm:text-lg font-extrabold text-[#1A56B0]">
              {PROFILE.education.school}
            </h3>
            <p className="text-xs sm:text-sm font-semibold text-[#22252A]">
              {PROFILE.education.major}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 md:text-right shrink-0">
          <div className="bg-[#FAF7D8] border border-[#99C280] px-4 py-2 rounded-sm">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#2F5B25]">
              GPA Tích lũy
            </p>
            <p className="text-lg font-extrabold text-[#1A56B0]">
              {PROFILE.education.gpa}
            </p>
          </div>
        </div>
      </div>

      {/* 4-column Polaroid Certificate Grid matching template Page 10 */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleCerts.map((cert) => (
          <button
            key={cert.id}
            type="button"
            onClick={() => setSelectedCert(cert)}
            className="polaroid-card p-2.5 text-left flex flex-col justify-between group hover:-translate-y-1 transition-transform cursor-pointer"
          >
            <div>
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-white border border-black/10">
                <CertificateArtwork cert={cert} />
                <div className="no-print absolute inset-0 bg-[#1A56B0]/0 group-hover:bg-[#1A56B0]/15 transition-colors flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A56B0] text-white text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow">
                    <ZoomIn className="w-3.5 h-3.5" />
                    Xem chi tiết
                  </span>
                </div>
              </div>
              <h4 className="mt-2.5 font-extrabold text-xs uppercase tracking-wide text-[#1A56B0] leading-snug">
                {cert.shortTitle}
              </h4>
              <p className="mt-0.5 text-[11px] font-semibold text-[#22252A]/80">
                {cert.issuer}
              </p>
            </div>
            <div className="mt-2 pt-1.5 border-t border-[#99C280]/50 flex items-center justify-between text-[10px] font-bold text-[#22252A]/70">
              <span>{cert.date}</span>
              {cert.credentialId && (
                <span className="text-[#B9262B] truncate max-w-[125px]">
                  {cert.credentialId}
                </span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Verification & Privacy Footer Strip */}
      <div className="mt-6 pt-4 border-t-2 border-[#99C280] flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          <SectionPill variant="red" className="text-[11px] py-1.5 px-3">
            10/10 CHỨNG CHỈ ĐÃ XÁC THỰC
          </SectionPill>
          {ADDITIONAL_CREDENTIALS.map((item) => (
            <div
              key={item.title}
              className="inline-flex items-center gap-1.5 bg-white border border-[#1A56B0]/20 px-3 py-1.5 rounded-sm text-xs"
            >
              <Award className="w-3.5 h-3.5 text-[#1A56B0] shrink-0" />
              <span className="font-bold text-[#22252A]">{item.title}</span>
              <span className="text-[#22252A]/65">· {item.issuer}</span>
            </div>
          ))}
          <span className="text-xs font-semibold text-[#22252A]/85">
            Đầy đủ minh chứng: Nghiệp vụ HCNS (Giỏi 8.6/10) · Tiếng Anh B1 · MOS 365 · SEONGON PM · Canva Academy.
          </span>
        </div>
        <p className="text-[11px] text-[#22252A]/70 inline-flex items-center gap-1 shrink-0">
          <ShieldCheck className="w-3.5 h-3.5 text-[#2F5B25] shrink-0" />
          Thông tin định danh cá nhân (CCCD, ngày sinh chi tiết) đã được ẩn bảo mật.
        </p>
      </div>

      {/* Lightbox Modal for Certificate Inspection */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-modal-title"
          className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedCert(null)}
        >
          <div
            className="paper-sheet max-w-3xl w-full max-h-[92vh] overflow-y-auto rounded-sm p-5 sm:p-7 relative border-2 border-[#1A56B0]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Đóng cửa sổ chứng chỉ"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white border border-[#1A56B0]/30 flex items-center justify-center text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-10">
              <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#1A56B0] text-white px-2.5 py-0.5">
                {selectedCert.category}
              </span>
              <h3
                id="cert-modal-title"
                className="mt-2 text-lg sm:text-xl font-extrabold text-[#1A56B0]"
              >
                {selectedCert.title}
              </h3>
              <p className="text-xs sm:text-sm font-semibold text-[#22252A]/80">
                Đơn vị cấp: {selectedCert.issuer} · Ngày cấp: {selectedCert.date}
                {selectedCert.credentialId
                  ? ` · Mã xác thực: ${selectedCert.credentialId}`
                  : ""}
              </p>
            </div>

            <div className="mt-4 aspect-[4/3] w-full max-w-2xl mx-auto border border-black/15 shadow-md rounded-xs overflow-hidden">
              <CertificateArtwork cert={selectedCert} large />
            </div>

            {selectedCert.highlights && selectedCert.highlights.length > 0 && (
              <div className="mt-4 bg-white border border-[#99C280] rounded-sm p-3.5 space-y-1.5">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0]">
                  Kết quả &amp; Chi tiết xác thực
                </p>
                <ul className="space-y-1 text-xs text-[#22252A]">
                  {selectedCert.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#2F5B25] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              {selectedCert.redactedNote ? (
                <p className="text-xs text-[#2F5B25] font-semibold inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  {selectedCert.redactedNote}
                </p>
              ) : (
                <span />
              )}

              <div className="flex flex-wrap gap-2">
                {selectedCert.pdfPath && (
                  <a
                    href={selectedCert.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#1A56B0] hover:bg-[#14438A] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Mở tệp PDF gốc
                  </a>
                )}
                {selectedCert.verifyUrl && (
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 bg-[#B9262B] hover:bg-[#961E22] text-white text-xs font-bold px-3.5 py-2 rounded-full transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Xác thực Certiport
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </SlideFrame>
  );
}
