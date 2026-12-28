"use client";

import React, { useState } from "react";
import { CV_DOWNLOADS, PROFILE } from "@/data/portfolio";
import {
  BlueStar,
  BlueStarburst,
  RedPaperclip,
  SectionPill,
  SlideFrame,
} from "./Decorations";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

export function ContactSlide() {
  const [copiedField, setCopiedField] = useState<
    "phone" | "email" | "draft" | null
  >(null);
  const [senderName, setSenderName] = useState("");
  const [subject, setSubject] = useState(
    "Trao đổi cơ hội hợp tác / Phỏng vấn — Lương Thị Yến Nhi"
  );
  const [message, setMessage] = useState("");
  const [sentNotice, setSentNotice] = useState(false);

  const handleCopy = async (
    value: string,
    field: "phone" | "email" | "draft"
  ) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard API fallback ignored safely
    }
  };

  const buildEmailBody = () => {
    const greeting = senderName.trim()
      ? `Chào Yến Nhi,\n\nMình là ${senderName.trim()}.\n`
      : "Chào Yến Nhi,\n\n";
    const bodyText =
      message.trim() ||
      "Mình đã xem Portfolio của bạn và muốn trao đổi thêm về cơ hội hợp tác / vị trí tuyển dụng phù hợp.";
    return `${greeting}${bodyText}\n\nTrân trọng.`;
  };

  const handleSendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim() || "Liên hệ từ Portfolio — Lương Thị Yến Nhi"
    )}&body=${encodeURIComponent(buildEmailBody())}`;
    window.location.href = mailtoUrl;
    setSentNotice(true);
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <SlideFrame id="contact" pageNumber="11" className="min-h-[560px]">
      <BlueStar className="w-5 h-5 absolute top-28 left-12 hidden sm:block" />
      <BlueStar className="w-4 h-4 absolute top-40 right-24 hidden lg:block" />
      <BlueStar className="w-9 h-9 absolute bottom-10 left-8 hidden sm:block -rotate-12" />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="outlined-title text-4xl sm:text-5xl md:text-[54px] uppercase">
            LET&apos;S WORK TOGETHER
          </h2>
          <p className="mt-2 text-[#1A56B0] font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            CÙNG LÀM VIỆC CHỨ? — SẴN SÀNG CHO CÁC VỊ TRÍ HR ADMIN, OFFICE OPERATIONS &amp; LỄ TÂN – ĐIỀU PHỐI.
          </p>
        </div>
      </div>

      {/* Quick Action CTA Strip inspired by docs/template/mau */}
      <div className="no-print mt-6 bg-white border-2 border-[#1A56B0]/20 rounded-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-xs">
        <div>
          <p className="text-sm sm:text-base font-extrabold text-[#1A56B0]">
            Kết nối nhanh &amp; Tải CV (PDF)
          </p>
          <p className="text-xs text-[#22252A]/80 mt-0.5">
            Tải bản CV phù hợp hoặc gửi email trực tiếp — mình luôn sẵn sàng phản hồi nhanh chóng.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.emailHref}
            className="inline-flex items-center gap-1.5 bg-[#1A56B0] hover:bg-[#14438A] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-colors"
          >
            <Mail className="w-4 h-4" />
            Gửi Email ngay
          </a>
          <button
            type="button"
            onClick={() => handleCopy(PROFILE.email, "email")}
            className="inline-flex items-center gap-1.5 bg-[#F3F2EE] hover:bg-[#E7E5DE] text-[#1A56B0] border border-[#1A56B0]/30 text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-colors cursor-pointer"
          >
            {copiedField === "email" ? (
              <>
                <Check className="w-4 h-4 text-[#2F5B25]" />
                Đã sao chép Email
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Sao chép Email
              </>
            )}
          </button>
          <a
            href={PROFILE.phoneHref}
            className="inline-flex items-center gap-1.5 bg-[#F3F2EE] hover:bg-[#E7E5DE] text-[#22252A] border border-black/15 text-xs sm:text-sm font-bold px-4 py-2 rounded-full transition-colors"
          >
            <Phone className="w-4 h-4 text-[#B9262B]" />
            {PROFILE.phone}
          </a>
        </div>
      </div>

      {/* Main 2-column Contact + Quick Email & CV Download Grid */}
      <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Postage-stamp photo + Direct Contact + CV Downloads */}
        <div className="lg:col-span-5 space-y-6">
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6">
            {/* Postage-stamp frame matching fortfolio.pdf Page 12 */}
            <div className="relative shrink-0 py-2">
              <BlueStarburst className="w-20 h-20 absolute -top-4 -right-7 rotate-12 z-0" />
              <RedPaperclip className="w-12 h-12 absolute -top-4 -left-4 z-20 -rotate-12" />
              <div className="stamp-frame -rotate-6 relative z-10 w-40 sm:w-44">
                <div className="aspect-[3/4] w-full overflow-hidden bg-white">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={PROFILE.portraits.contact}
                    alt={PROFILE.fullName}
                    style={{
                      objectPosition: "62% 24%",
                      transform: "scale(1.28)",
                      transformOrigin: "62% 24%",
                    }}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Direct Info */}
            <div className="space-y-3.5 text-center sm:text-left">
              <div>
                <SectionPill variant="blue" className="text-[11px] py-1 px-3">
                  PHONE
                </SectionPill>
                <div className="mt-1.5 flex items-center justify-center sm:justify-start gap-2">
                  <a
                    href={PROFILE.phoneHref}
                    className="text-lg sm:text-xl font-extrabold text-[#B9262B] hover:underline"
                  >
                    {PROFILE.phone}
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, "phone")}
                    aria-label="Sao chép số điện thoại"
                    className="no-print text-[11px] font-bold bg-white border border-[#1A56B0]/30 text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white px-2 py-0.5 rounded-full transition-colors cursor-pointer"
                  >
                    {copiedField === "phone" ? "Đã chép" : "Copy"}
                  </button>
                </div>
              </div>

              <div>
                <SectionPill variant="blue" className="text-[11px] py-1 px-3">
                  EMAIL
                </SectionPill>
                <p className="mt-1.5 text-sm sm:text-base font-extrabold text-[#B9262B] break-all">
                  <a href={PROFILE.emailHref} className="hover:underline">
                    {PROFILE.email}
                  </a>
                </p>
              </div>

              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-xs font-bold text-[#22252A]">
                <MapPin className="w-4 h-4 text-[#1A56B0] shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>

          {/* CV Download Cards */}
          <div className="bg-white border-2 border-[#99C280] rounded-sm p-4 space-y-2.5">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#1A56B0]">
              Tải CV bản mới nhất (PDF)
            </p>
            <div className="space-y-2">
              {CV_DOWNLOADS.map((cv) => (
                <div
                  key={cv.id}
                  className="flex items-center justify-between gap-2 bg-[#F3F2EE] border border-black/10 p-2.5 rounded-xs"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#22252A] truncate">
                      {cv.label}
                    </p>
                    <p className="text-[11px] text-[#22252A]/70 truncate">
                      {cv.subtitle}
                    </p>
                  </div>
                  <div className="no-print flex items-center gap-1.5 shrink-0">
                    <a
                      href={cv.filePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white border border-[#1A56B0]/30 text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white transition-colors"
                      title="Xem trước PDF"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={cv.filePath}
                      download={cv.fileName}
                      className="inline-flex items-center gap-1 bg-[#B9262B] hover:bg-[#961E22] text-white text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Tải
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Quick Email Form + Giant THANK YOU! */}
        <div className="lg:col-span-7 space-y-5">
          <form
            onSubmit={handleSendEmail}
            className="no-print bg-white border-2 border-[#1A56B0]/25 rounded-sm p-5 sm:p-6 shadow-xs space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <SectionPill variant="red" className="text-[11px] py-1 px-3">
                GỬI EMAIL NHANH
              </SectionPill>
              <span className="text-[11px] font-semibold text-[#22252A]/70">
                Gửi trực tiếp tới {PROFILE.email}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-bold text-[#22252A] mb-1"
                >
                  Tên / Doanh nghiệp của bạn
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="VD: Minh Anh — HR Công ty ABC"
                  className="w-full text-xs sm:text-sm bg-[#F8F8F5] border border-black/15 rounded-xs px-3 py-2 focus:outline-none focus:border-[#1A56B0]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold text-[#22252A] mb-1"
                >
                  Tiêu đề Email
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-[#F8F8F5] border border-black/15 rounded-xs px-3 py-2 focus:outline-none focus:border-[#1A56B0]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-bold text-[#22252A] mb-1"
              >
                Lời nhắn / Thông tin vị trí tuyển dụng
              </label>
              <textarea
                id="contact-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Nhập lời nhắn, lịch phỏng vấn dự kiến hoặc thông tin công việc..."
                className="w-full text-xs sm:text-sm bg-[#F8F8F5] border border-black/15 rounded-xs px-3 py-2 focus:outline-none focus:border-[#1A56B0] resize-none"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 bg-[#1A56B0] hover:bg-[#14438A] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Mở ứng dụng Email &amp; Gửi
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `To: ${PROFILE.email}\nSubject: ${subject}\n\n${buildEmailBody()}`,
                      "draft"
                    )
                  }
                  className="inline-flex items-center gap-1.5 bg-[#F3F2EE] hover:bg-[#E7E5DE] text-[#22252A] border border-black/15 text-xs font-bold px-3.5 py-2.5 rounded-full transition-colors cursor-pointer"
                >
                  {copiedField === "draft" ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2F5B25]" />
                      Đã chép nội dung
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Sao chép nội dung
                    </>
                  )}
                </button>
              </div>
              {sentNotice && (
                <span className="text-xs font-bold text-[#2F5B25]">
                  Đã mở trình gửi email của bạn!
                </span>
              )}
            </div>
          </form>

          {/* Giant THANK YOU! matching template Page 12 */}
          <div className="pt-2 text-right">
            <p className="outlined-title text-4xl sm:text-5xl md:text-6xl uppercase select-none">
              THANK YOU!
            </p>
          </div>
        </div>
      </div>
    </SlideFrame>
  );
}
