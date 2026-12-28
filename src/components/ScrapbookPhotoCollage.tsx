"use client";

import React, { useState } from "react";
import type { JobPhotoItem } from "@/data/portfolio";
import { BlueStar, SectionPill } from "./Decorations";
import { Camera, ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";

const SUB_CARD_STYLES = [
  {
    tilt: "rotate-2 md:rotate-3 md:-translate-y-1",
    tape: "bg-[#DFD6C0] -rotate-6 -top-2.5 left-1/2 -translate-x-1/2",
  },
  {
    tilt: "-rotate-2 md:-rotate-3 md:translate-y-2",
    tape: "bg-[#FBE86F] rotate-4 -top-2.5 right-4",
  },
  {
    tilt: "rotate-1 md:rotate-2 md:-translate-y-1",
    tape: "bg-[#99C280]/85 -rotate-3 -top-2.5 left-5",
  },
  {
    tilt: "-rotate-1 md:-rotate-2 md:translate-y-1",
    tape: "bg-[#DFD6C0] rotate-6 -top-2.5 right-6",
  },
];

export function ScrapbookPhotoCollage({
  photos,
  badgeLabel = "HÌNH ẢNH THỰC TẾ CÔNG VIỆC",
  subtitle,
  accent = "blue",
  orientation = "portrait",
}: {
  photos: JobPhotoItem[];
  badgeLabel?: string;
  subtitle: string;
  accent?: "blue" | "red";
  orientation?: "portrait" | "landscape";
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (photos.length === 0) return null;

  const [heroPhoto, ...sidePhotos] = photos;
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;
  const aspectClass =
    orientation === "landscape" ? "aspect-[4/3]" : "aspect-[3/4]";

  const showPrev = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  };

  return (
    <div className="mt-8 pt-6 border-t-2 border-[#99C280]">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <div className="flex flex-wrap items-center gap-2.5">
          <SectionPill variant={accent} className="text-[11px] py-1.5 px-3">
            <span className="inline-flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5" />
              {badgeLabel}
            </span>
          </SectionPill>
          <span className="text-xs font-bold text-[#22252A]/80">
            {subtitle}
          </span>
        </div>
      </div>

      {/* Asymmetric Scrapbook Collage: 1 Featured Hero + Surrounding Tilted Polaroids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-6 items-center py-2">
        {/* Featured Main Hero Polaroid */}
        <div className="lg:col-span-6 relative px-1 sm:px-3">
          <BlueStar className="w-7 h-7 absolute -top-4 -left-1 z-20 -rotate-12 hidden sm:block" />
          <BlueStar
            className="w-5 h-5 absolute -bottom-3 right-2 z-20 rotate-12 hidden sm:block"
            color="#B9262B"
          />

          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="polaroid-card relative w-full p-3 sm:p-3.5 text-left -rotate-2 hover:rotate-0 hover:scale-[1.015] hover:z-20 transition-all duration-300 cursor-pointer group"
          >
            {/* Top decorative washi tape */}
            <span
              aria-hidden="true"
              className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#FBE86F]/95 shadow-xs rotate-2 z-10 pointer-events-none"
            />
            <span className="absolute top-5 left-5 z-10 bg-[#B9262B] text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 shadow-sm">
              NỔI BẬT
            </span>

            <div
              className={`relative ${aspectClass} w-full overflow-hidden bg-[#ECEAE4] border border-black/10`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={heroPhoto.imagePath}
                alt={heroPhoto.caption}
                style={{
                  objectPosition: heroPhoto.objectPosition ?? "50% 65%",
                }}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="no-print absolute inset-0 bg-[#1A56B0]/0 group-hover:bg-[#1A56B0]/18 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A56B0] text-white text-xs font-bold px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 shadow">
                  <ZoomIn className="w-4 h-4" />
                  Xem ảnh lớn
                </span>
              </div>
            </div>

            <div className="mt-3 px-1">
              <p className="font-extrabold text-xs sm:text-sm uppercase tracking-wide text-[#1A56B0]">
                {heroPhoto.caption}
              </p>
              <p className="mt-0.5 text-[11px] sm:text-xs text-[#22252A]/80 leading-relaxed">
                {heroPhoto.detail}
              </p>
            </div>
          </button>
        </div>

        {/* Surrounding Tilted Polaroid Cluster */}
        <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4 sm:gap-5 px-1 sm:px-2">
          {sidePhotos.map((photo, idx) => {
            const style = SUB_CARD_STYLES[idx % SUB_CARD_STYLES.length];
            const isLastOdd =
              sidePhotos.length === 3 && idx === 2
                ? "col-span-2 sm:col-span-1 lg:col-span-2 lg:w-3/5 lg:mx-auto"
                : "";
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx + 1)}
                className={`polaroid-card relative p-2.5 text-left transition-all duration-300 cursor-pointer group hover:rotate-0 hover:scale-[1.04] hover:z-20 ${style.tilt} ${isLastOdd}`}
              >
                {/* Small corner masking tape */}
                <span
                  aria-hidden="true"
                  className={`absolute w-14 h-4 shadow-xs z-10 pointer-events-none ${style.tape}`}
                />

                <div
              className={`relative ${aspectClass} w-full overflow-hidden bg-[#ECEAE4] border border-black/10`}
            >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.imagePath}
                    alt={photo.caption}
                    style={{
                      objectPosition: photo.objectPosition ?? "50% 65%",
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="no-print absolute inset-0 bg-[#1A56B0]/0 group-hover:bg-[#1A56B0]/18 transition-colors flex items-center justify-center">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-[#1A56B0] text-white text-[11px] font-bold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow">
                      <ZoomIn className="w-3.5 h-3.5" />
                      Xem lớn
                    </span>
                  </div>
                </div>

                <p className="mt-2 font-extrabold text-[11px] uppercase tracking-wide text-[#1A56B0] leading-snug text-center">
                  {photo.caption}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal with Prev/Next navigation */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="collage-modal-title"
          className="no-print fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="paper-sheet max-w-2xl w-full max-h-[92vh] overflow-y-auto rounded-sm p-4 sm:p-6 relative border-2 border-[#1A56B0]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Đóng ảnh"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white border border-[#1A56B0]/30 flex items-center justify-center text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white transition-colors cursor-pointer z-10"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pr-10">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider bg-[#B9262B] text-white px-2.5 py-0.5">
                  {activePhoto.company}
                </span>
                <span className="text-[11px] font-bold text-[#1A56B0]">
                  {activeIndex + 1} / {photos.length}
                </span>
              </div>
              <h3
                id="collage-modal-title"
                className="mt-2 text-lg sm:text-xl font-extrabold text-[#1A56B0]"
              >
                {activePhoto.caption}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#22252A]/85">
                {activePhoto.detail}
              </p>
            </div>

            <div className="mt-4 bg-white p-2 border border-black/10 rounded-xs flex justify-center relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activePhoto.imagePath}
                alt={activePhoto.caption}
                className="max-h-[62vh] w-auto object-contain"
              />
            </div>

            {photos.length > 1 && (
              <div className="mt-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={showPrev}
                  className="inline-flex items-center gap-1 bg-white border border-[#1A56B0]/30 text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Ảnh trước
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  className="inline-flex items-center gap-1 bg-white border border-[#1A56B0]/30 text-[#1A56B0] hover:bg-[#1A56B0] hover:text-white text-xs font-bold px-3.5 py-1.5 rounded-full transition-colors cursor-pointer"
                >
                  Ảnh tiếp
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
