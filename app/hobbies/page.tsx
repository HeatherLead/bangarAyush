"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

const ARCHIVE_COUNT = 26;

const BENTO_SPANS = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-2",
];

const ARCHIVE_IMAGES = Array.from({ length: ARCHIVE_COUNT }, (_, i) => ({
  id: i + 1,
  src: `/archive/${i + 1}.jpg`,
  alt: `Archive frame ${String(i + 1).padStart(2, "0")}`,
  span: BENTO_SPANS[i % BENTO_SPANS.length],
}));

export default function HobbiesPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight")
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % ARCHIVE_IMAGES.length
        );
      if (e.key === "ArrowLeft")
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + ARCHIVE_IMAGES.length) % ARCHIVE_IMAGES.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex]);

  const activeImage = activeIndex !== null ? ARCHIVE_IMAGES[activeIndex] : null;

  return (
    <div className="min-h-screen bg-[#2b282e] text-[#edeaf2] px-4 pt-8 pb-24 sm:px-8 md:py-12 md:pl-12 md:pr-24">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 border-b border-[#6b587b]/30 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 border border-[#6b587b]/40 bg-[#221f25] px-3 py-1 text-[11px] tracking-[0.18em] text-[#a59daf]">
              <span className="h-2 w-2 bg-[#f2c14e]" />
              <span>ARCHIVE · {ARCHIVE_COUNT} FRAMES</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
              MY <span className="text-[#6b587b]">ARCHIVE</span>
            </h1>
          </div>
          <p className="max-w-xs text-xs leading-relaxed text-[#a59daf] sm:text-right sm:text-sm">
            Moments, places, and frames outside the editor. Tap any tile to
            inspect.
          </p>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 auto-rows-[135px] sm:auto-rows-[170px] lg:auto-rows-[185px] grid-flow-dense gap-2 sm:gap-2.5">
          {ARCHIVE_IMAGES.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open ${item.alt}`}
              className={`group relative overflow-hidden border border-[#6b587b]/30 bg-[#221f25] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c14e] ${item.span}`}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 20vw"
                quality={70}
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18151d]/75 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="pointer-events-none absolute bottom-2 left-2 border border-[#6b587b]/50 bg-[#221f25]/90 px-1.5 py-0.5 text-[10px] font-bold tracking-widest text-[#edeaf2] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                #{String(item.id).padStart(2, "0")}
              </span>
            </button>
          ))}
        </div>
      </div>

      {activeImage && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141118]/92 p-4 pb-24 md:p-10 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col border border-[#6b587b]/50 bg-[#221f25] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#6b587b]/30 px-4 py-2.5 text-xs tracking-[0.18em] text-[#a59daf]">
              <span>
                FRAME{" "}
                <strong className="text-[#f2c14e]">
                  #{String(activeImage.id).padStart(2, "0")}
                </strong>{" "}
                / {ARCHIVE_COUNT}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#6b587b]/40 text-[#edeaf2] hover:border-[#f2c14e] hover:text-[#f2c14e] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative h-[60vh] sm:h-[72vh] w-full bg-[#18151d]">
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                fill
                sizes="90vw"
                quality={85}
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#6b587b]/30 px-4 py-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + ARCHIVE_IMAGES.length) %
                      ARCHIVE_IMAGES.length
                  )
                }
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#6b587b]/40 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#edeaf2] hover:border-[#f2c14e] hover:text-[#f2c14e] transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
                Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % ARCHIVE_IMAGES.length)
                }
                className="inline-flex cursor-pointer items-center gap-1.5 border border-[#6b587b]/40 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#edeaf2] hover:border-[#f2c14e] hover:text-[#f2c14e] transition-colors"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
