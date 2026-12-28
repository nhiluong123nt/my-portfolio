"use client";

import React, { useEffect, useState } from "react";
import { CV_DOWNLOADS, SLIDE_NAV_ITEMS } from "@/data/portfolio";
import { Download, Menu, Printer, X } from "lucide-react";

export function Navbar() {
  const [activeId, setActiveId] = useState("cover");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = SLIDE_NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7], rootMargin: "-10% 0px -35% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="no-print sticky top-3 z-40 px-3 sm:px-6 pointer-events-none">
      <nav
        aria-label="Điều hướng trang Portfolio"
        className="pointer-events-auto max-w-[1440px] mx-auto bg-[#F3F2EE]/95 backdrop-blur-md border-2 border-[#1A56B0]/25 rounded-full px-3 sm:px-5 py-2 shadow-lg flex items-center justify-between gap-2"
      >
        <a
          href="#cover"
          className="flex items-center gap-2 font-extrabold text-xs sm:text-sm tracking-wide text-[#1A56B0] shrink-0"
        >
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#B9262B]" />
          <span>YẾN NHI · 2026</span>
        </a>

        {/* Desktop compact slide links */}
        <div className="hidden xl:flex items-center gap-1 overflow-x-auto">
          {SLIDE_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors whitespace-nowrap ${
                  isActive
                    ? "bg-[#1A56B0] text-white"
                    : "text-[#22252A]/80 hover:bg-[#99C280]/35 hover:text-[#1A56B0]"
                }`}
              >
                <span className="opacity-70 mr-1">{item.num}</span>
                {item.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={CV_DOWNLOADS[0].filePath}
            download={CV_DOWNLOADS[0].fileName}
            className="inline-flex items-center gap-1.5 bg-[#B9262B] hover:bg-[#961E22] text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors"
            title="Tải CV (PDF)"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Tải CV</span>
          </a>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 bg-[#1A56B0] hover:bg-[#14438A] text-white text-xs font-bold px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            title="In hoặc lưu Portfolio dạng PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Lưu PDF</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#1A56B0]/30 text-[#1A56B0] hover:bg-[#1A56B0]/10 cursor-pointer"
            aria-label="Mở menu điều hướng"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile / Tablet dropdown */}
      {mobileOpen && (
        <div className="pointer-events-auto xl:hidden max-w-[1440px] mx-auto mt-2 bg-[#F3F2EE] border-2 border-[#1A56B0]/25 rounded-2xl p-3 shadow-xl grid grid-cols-2 sm:grid-cols-4 gap-1.5">
          {SLIDE_NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-colors ${
                  isActive
                    ? "bg-[#1A56B0] text-white"
                    : "text-[#22252A] hover:bg-[#99C280]/30"
                }`}
              >
                <span className="opacity-70 mr-1.5">{item.num}</span>
                {item.label}
              </a>
            );
          })}
        </div>
      )}
    </header>
  );
}
