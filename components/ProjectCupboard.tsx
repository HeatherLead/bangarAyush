"use client";

import { useCallback, useRef, useState } from "react";
import { PROJECTS, ProjectBook } from "@/store/Data";
import { BOOK_STYLES, BookSpineFace } from "@/components/BookSpineFace";
import BookTableOverlay, { BookRect } from "@/components/BookTableOverlay";

const TOP_SHELF = PROJECTS.slice(0, 4);
const BOTTOM_SHELF = PROJECTS.slice(4);

export default function ProjectCupboard() {
  const [hoveredBook, setHoveredBook] = useState<ProjectBook | null>(null);
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const bookRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const registerBookRef = useCallback((slug: string, el: HTMLButtonElement | null) => {
    bookRefs.current[slug] = el;
  }, []);

  const getOriginRect = useCallback((slug: string): BookRect | null => {
    const el = bookRefs.current[slug];
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    return {
      left: rect.left,
      top: rect.top,
      width: rect.width,
      height: rect.height,
    };
  }, []);

  const handleOpenBook = useCallback((book: ProjectBook) => {
    setHoveredBook(null);
    setActiveSlug(book.slug);
  }, []);

  const handleClosed = useCallback(() => {
    setActiveSlug(null);
  }, []);

  return (
    <div className="relative flex min-h-screen lg:h-full w-full items-center justify-center overflow-hidden bg-[#2b282e] px-5 py-14 pb-20 sm:px-6 sm:py-16 md:pl-28 lg:px-16 lg:py-10">
      {/* Subtle top & bottom transitions bridging #experiences and #socials */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#221f25] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2b282e] to-transparent"
      />

      {/* Ambient plum studio glow behind the wall shelf */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-1/2 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(107,88,123,0.22)_0%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
        {/* LEFT SIDE: Title & Interactive Volume Prompt */}
        <div className="flex w-full flex-col items-start gap-5 lg:w-[42%]">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#6b587b]/40 bg-[#221f25]/80 px-3 py-1 text-[11px] tracking-[0.18em] text-[#a59daf]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#f2c14e] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f2c14e]" />
            </span>
            <span>07 VOLUMES · INTERACTIVE SHELF</span>
          </div>

          <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.03]">
            MY{" "}
            <span className="text-[#6b587b] drop-shadow-[0_2px_24px_rgba(107,88,123,0.45)]">
              PROJECTS
            </span>
          </h1>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#a59daf]">
            A curated bookshelf of applications, tools, and systems I&apos;ve
            built. Click any volume to pull it off the shelf and open it flat on
            the desk.
          </p>

          {/* Live Hover / Inspection Status Pill */}
          <div className="min-h-[40px] pt-1">
            {hoveredBook && !activeSlug ? (
              <div className="inline-flex items-center gap-2.5 rounded-lg border border-[#6b587b]/65 bg-[#221f25]/95 px-3.5 py-2 text-xs tracking-wider text-[#edeaf2] shadow-lg">
                <span className="rounded border border-[#f2c14e]/60 bg-[#35313a] px-1.5 py-0.5 text-[10px] font-bold text-[#f2c14e]">
                  CLICK
                </span>
                <span className="font-bold text-[#f2c14e]">
                  VOL. {hoveredBook.roman} · {hoveredBook.title.toUpperCase()}
                </span>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2 text-xs tracking-wider text-[#7b6f8a]">
                <span>▸ Select a spine on the shelf to inspect</span>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT SIDE: Modern Sculpted Wavy Wall Bookshelf */}
        <div className="flex w-full items-center justify-center lg:w-[55%]">
          <div
            style={{
              width: "min(86vw, 410px, calc(78vh * 5 / 7))",
              height: "min(calc(86vw * 7 / 5), 574px, 78vh)",
            }}
            className="relative shrink-0 select-none"
          >
            {/* Organic Wavy Lavender-Plum Backing Board */}
            <svg
              viewBox="0 0 400 560"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_28px_46px_rgba(0,0,0,0.68)]"
            >
              <defs>
                <linearGradient id="wavyShelfFace" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#846f99" />
                  <stop offset="52%" stopColor="#6b587b" />
                  <stop offset="100%" stopColor="#544463" />
                </linearGradient>
                <linearGradient id="wavyShelfEdge" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#574767" />
                  <stop offset="100%" stopColor="#3c3148" />
                </linearGradient>
              </defs>

              {/* Extruded subtle 3D thickness edge */}
              <path
                transform="translate(5, 7)"
                fill="url(#wavyShelfEdge)"
                d="M158,20 C210,16 250,48 292,76 C332,102 356,122 346,162 C338,194 334,206 358,244 C382,282 384,328 362,366 C346,394 344,414 354,446 C366,484 344,524 294,536 C244,548 164,544 106,522 C54,502 44,462 56,422 C66,388 64,370 42,338 C16,300 18,248 44,210 C64,180 62,158 54,126 C44,82 88,26 158,20 Z"
              />

              {/* Front Matte Sculpted Board */}
              <path
                fill="url(#wavyShelfFace)"
                stroke="rgba(237, 234, 242, 0.22)"
                strokeWidth="1.5"
                d="M158,20 C210,16 250,48 292,76 C332,102 356,122 346,162 C338,194 334,206 358,244 C382,282 384,328 362,366 C346,394 344,414 354,446 C366,484 344,524 294,536 C244,548 164,544 106,522 C54,502 44,462 56,422 C66,388 64,370 42,338 C16,300 18,248 44,210 C64,180 62,158 54,126 C44,82 88,26 158,20 Z"
              />
            </svg>

            {/* SHELF 1 (Top): Trailing Potted Plant + Horizontal Stacked Decor Books */}
            <div
              style={{ bottom: "74%", left: "19%", right: "20%" }}
              className="pointer-events-none absolute flex flex-col"
            >
              <div className="flex items-end justify-between px-2.5 pb-[1px]">
                {/* Minimalist Ceramic Pot + Cascading Leaves */}
                <div className="relative h-10 w-10 sm:h-12 sm:w-12">
                  <svg viewBox="0 0 48 48" className="h-full w-full overflow-visible">
                    <path
                      d="M15,24 L33,24 L30,44 C30,45.5 28.5,46 27,46 L21,46 C19.5,46 18,45.5 18,44 Z"
                      fill="#e5ded6"
                    />
                    <rect x="14" y="21" width="20" height="4" rx="1.5" fill="#f2ece4" />
                    <path
                      d="M24,21 C18,12 10,16 12,24 C8,28 6,34 9,38 C12,35 14,30 16,25 C19,18 24,21 24,21 Z"
                      fill="#5a825c"
                    />
                    <path
                      d="M24,21 C22,11 28,8 34,14 C38,18 36,24 30,22 C27,21 25,21 24,21 Z"
                      fill="#6e9a6f"
                    />
                    <circle cx="19" cy="15" r="4" fill="#4f7451" />
                    <circle cx="28" cy="16" r="4.5" fill="#5e8760" />
                  </svg>
                </div>

                {/* Stacked Horizontal Accent Books */}
                <div className="flex flex-col items-center gap-[1px]">
                  <div className="h-2 w-14 sm:w-16 rounded-[2px] bg-[#232029] shadow-xs" />
                  <div className="h-2.5 w-16 sm:w-20 rounded-[2px] bg-[#3d2936] shadow-xs" />
                  <div className="h-2.5 w-16 sm:w-20 rounded-[2px] bg-[#25323d] shadow-xs" />
                </div>

                {/* Tiny ceramic trinket */}
                <div className="h-2.5 w-4 rounded-t-full bg-[#352d3e]" />
              </div>
              <ShelfPlank />
            </div>

            {/* SHELF 2 (Upper-Mid): 4 Project Books + Mini Framed Print + Cloud */}
            <div
              style={{ bottom: "50.4%", left: "12%", right: "12%", height: "20%" }}
              className="absolute flex flex-col justify-end"
            >
              <div className="flex flex-1 min-h-0 items-end justify-between px-3 sm:px-4">
                <div className="flex h-full items-end gap-1 sm:gap-1.5">
                  {TOP_SHELF.map((book) => (
                    <ShelfBookButton
                      key={book.slug}
                      book={book}
                      isTakenOut={activeSlug === book.slug}
                      onHover={setHoveredBook}
                      onOpen={handleOpenBook}
                      registerRef={registerBookRef}
                    />
                  ))}
                </div>

                {/* Minimalist Framed Art + Cloud Sculpture */}
                <div className="pointer-events-none flex items-end gap-1.5 pb-[1px]">
                  <div className="relative h-10 w-8 sm:h-12 sm:w-10 rounded-[2px] border-[2.5px] border-[#dfd4ec] bg-[#2c2335] p-1 shadow-md">
                    <div className="h-full w-full rounded-[1px] bg-gradient-to-b from-[#9e8bb0] via-[#d2a8b8] to-[#5a4869]" />
                  </div>
                  <svg
                    viewBox="0 0 36 22"
                    className="h-4 w-7 sm:h-5 sm:w-8 drop-shadow-sm"
                  >
                    <path
                      d="M7,20 C3.5,20 1,17.5 1,14.2 C1,11.2 3.2,8.8 6.1,8.5 C7.1,4.4 10.8,1.5 15.1,1.5 C19.5,1.5 23.2,4.5 24.2,8.7 C24.8,8.5 25.5,8.4 26.2,8.4 C30.5,8.4 34,11.6 34,15.5 C34,18.2 31.8,20 28.8,20 Z"
                      fill="#f0ebf5"
                    />
                  </svg>
                </div>
              </div>
              <ShelfPlank />
            </div>

            {/* SHELF 3 (Lower-Mid): Candle + Vase + 3 Project Books + Mini Succulent */}
            <div
              style={{ bottom: "27.1%", left: "15%", right: "14%", height: "20%" }}
              className="absolute flex flex-col justify-end"
            >
              <div className="flex flex-1 min-h-0 items-end justify-between px-2.5 sm:px-3">
                {/* Warm Cozy Candle + Ceramic Bud Vase */}
                <div className="pointer-events-none flex items-end gap-1.5 sm:gap-2 pb-[1px]">
                  <div className="relative flex flex-col items-center">
                    <span className="h-2.5 w-2 rounded-full bg-[#f2c14e] blur-[3px] opacity-80" />
                    <span className="-mt-1.5 h-2 w-1 rounded-full bg-[#ffe8a3]" />
                    <div className="h-5 w-5 sm:h-6 sm:w-6 rounded-t-[2px] rounded-b-[4px] bg-[#ede6df] shadow-sm" />
                    <div className="h-1 w-6 sm:w-7 rounded-full bg-[#4a372f]" />
                  </div>

                  <div className="relative flex flex-col items-center">
                    <svg viewBox="0 0 24 28" className="h-7 w-6 sm:h-8 sm:w-7 -mb-1">
                      <path
                        d="M12,26 L9,10 M12,26 L15,11 M12,26 L12,7"
                        stroke="#c7b2a6"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                      />
                      <circle cx="9" cy="9" r="2" fill="#d9b4a8" />
                      <circle cx="15" cy="10" r="2" fill="#e5c7bc" />
                      <circle cx="12" cy="6" r="2.2" fill="#d9b4a8" />
                    </svg>
                    <div className="h-7 w-5 sm:h-8 sm:w-6 rounded-t-md rounded-b-xl bg-[#d6b3b0] shadow-sm" />
                  </div>
                </div>

                {/* 3 Remaining Project Books */}
                <div className="flex h-full items-end gap-1 sm:gap-1.5">
                  {BOTTOM_SHELF.map((book) => (
                    <ShelfBookButton
                      key={book.slug}
                      book={book}
                      isTakenOut={activeSlug === book.slug}
                      onHover={setHoveredBook}
                      onOpen={handleOpenBook}
                      registerRef={registerBookRef}
                    />
                  ))}
                </div>

                {/* Mini Plant on Right */}
                <div className="pointer-events-none hidden sm:flex flex-col items-center pb-[1px]">
                  <div className="flex gap-0.5 -mb-1">
                    <span className="h-3 w-2.5 rounded-full bg-[#5b855e] -rotate-12" />
                    <span className="h-3.5 w-2.5 rounded-full bg-[#6d9c70]" />
                    <span className="h-3 w-2.5 rounded-full bg-[#4e7551] rotate-12" />
                  </div>
                  <div className="h-5 w-6 rounded-b-md rounded-t-[2px] bg-[#e5ded6] shadow-xs" />
                </div>
              </div>
              <ShelfPlank />
            </div>

            {/* SHELF 4 (Bottom): Ceramic Bowl + Stacked Books + Grid Cube */}
            <div
              style={{ bottom: "8.9%", left: "20%", right: "20%" }}
              className="pointer-events-none absolute flex flex-col"
            >
              <div className="flex items-end justify-between px-2.5 pb-[1px]">
                {/* Ceramic Bowl */}
                <div className="h-4 w-8 sm:h-5 sm:w-10 rounded-b-full rounded-t-[3px] bg-[#e6dfd8] shadow-sm" />

                {/* 2 Stacked Coffee-Table Books */}
                <div className="flex flex-col items-center gap-[1px]">
                  <div className="h-2.5 w-16 sm:w-20 rounded-[2px] bg-[#465166] shadow-xs" />
                  <div className="h-3 w-18 sm:w-22 rounded-[2px] bg-[#2a3346] shadow-xs" />
                </div>

                {/* 3x3 Decorative Grid Cube */}
                <div className="grid grid-cols-3 gap-[1.5px] rounded-[2px] bg-[#3f324d] p-[2px] shadow-sm">
                  {Array.from({ length: 9 }).map((_, idx) => (
                    <span
                      key={idx}
                      className="h-1.5 w-1.5 rounded-[1px] bg-[#d8c8b8]"
                    />
                  ))}
                </div>
              </div>
              <ShelfPlank />
            </div>
          </div>
        </div>
      </div>

      {activeSlug && (
        <BookTableOverlay
          slug={activeSlug}
          getOriginRect={getOriginRect}
          onSelectSlug={setActiveSlug}
          onClosed={handleClosed}
        />
      )}
    </div>
  );
}

function ShelfPlank() {
  return (
    <div className="relative h-2.5 sm:h-3 w-full rounded-full bg-gradient-to-b from-[#917ca6] via-[#76618a] to-[#574768] shadow-[0_6px_12px_rgba(25,18,34,0.55),inset_0_1px_1px_rgba(255,255,255,0.28)]" />
  );
}

function ShelfBookButton({
  book,
  isTakenOut,
  onHover,
  onOpen,
  registerRef,
}: {
  book: ProjectBook;
  isTakenOut: boolean;
  onHover: (book: ProjectBook | null) => void;
  onOpen: (book: ProjectBook) => void;
  registerRef: (slug: string, el: HTMLButtonElement | null) => void;
}) {
  const style = BOOK_STYLES[book.slug];

  return (
    <button
      ref={(el) => registerRef(book.slug, el)}
      type="button"
      onClick={() => onOpen(book)}
      onMouseEnter={() => onHover(book)}
      onMouseLeave={() => onHover(null)}
      onFocus={() => onHover(book)}
      onBlur={() => onHover(null)}
      aria-label={`Inspect ${book.title} project`}
      className={`group relative flex ${style.heightPct} ${style.widthClass} ${
        style.tiltClass ?? ""
      } shrink-0 cursor-pointer rounded-t-[3px] rounded-b-[2px] transition-[transform,box-shadow] duration-200 ease-out will-change-transform ${
        isTakenOut
          ? "opacity-0 pointer-events-none"
          : "hover:-translate-y-[8%] hover:rotate-0 hover:scale-[1.06] hover:z-10 hover:ring-1 hover:ring-[#f2c14e]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f2c14e] shadow-[-2px_2px_6px_rgba(0,0,0,0.48)] hover:shadow-[-6px_8px_16px_rgba(0,0,0,0.65),0_0_16px_rgba(242,193,78,0.3)]"
      }`}
    >
      <BookSpineFace book={book} style={style} />
    </button>
  );
}
