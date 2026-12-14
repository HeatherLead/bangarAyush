"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { gsap } from "gsap";
import { useLenis } from "lenis/react";
import { PROJECTS } from "@/store/Data";
import { BOOK_STYLES, BookSpineFace } from "@/components/BookSpineFace";
import ProjectBookSpread, {
  BookDeskHeader,
  BookLeftPage,
  BookRightPage,
} from "@/components/ProjectBookSpread";

export interface BookRect {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface BookTableOverlayProps {
  slug: string;
  getOriginRect: (slug: string) => BookRect | null;
  onSelectSlug: (slug: string) => void;
  onClosed: () => void;
}

interface StageMetrics {
  isDesktop: boolean;
  targetLeft: number;
  targetTop: number;
  targetW: number;
  targetH: number;
  thickness: number;
  dx: number;
  dy: number;
  startScale: number;
  startScaleZ: number;
}

export default function BookTableOverlay({
  slug,
  getOriginRect,
  onSelectSlug,
  onClosed,
}: BookTableOverlayProps) {
  const lenis = useLenis();
  const bookIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const book = PROJECTS[bookIndex];
  const style = BOOK_STYLES[book.slug];

  const [metrics, setMetrics] = useState<StageMetrics | null>(null);
  const [isSettled, setIsSettled] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const tableBackdropRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const spreadSlotRef = useRef<HTMLDivElement>(null);
  const settledSpreadRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const bookRootRef = useRef<HTMLDivElement>(null);
  const leftFlapRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const pageEdgesRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  // Lock background Lenis + body scroll while the book sits on the table
  useEffect(() => {
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
    };
  }, [lenis]);

  // Measure target open-book slot vs shelf book rect once mounted
  useLayoutEffect(() => {
    if (metrics) return;
    const slotEl = spreadSlotRef.current;
    if (!slotEl) return;

    const isDesktop = window.innerWidth >= 1024;
    const origin = getOriginRect(slug);
    const fallbackRect: BookRect = {
      left: window.innerWidth * 0.25,
      top: window.innerHeight * 0.3,
      width: 52,
      height: 180,
    };
    const originRect = origin ?? fallbackRect;

    let targetLeft: number;
    let targetTop: number;
    let targetW: number;
    let targetH: number;

    if (isDesktop) {
      const slotRect = slotEl.getBoundingClientRect();
      targetLeft = slotRect.left;
      targetTop = slotRect.top;
      targetW = Math.max(slotRect.width, 200);
      targetH = Math.max(slotRect.height, 200);
    } else {
      targetW = Math.min(window.innerWidth - 24, 560);
      const closedW = targetW / 2;
      targetH = Math.round(closedW * 1.42);
      targetLeft = (window.innerWidth - targetW) / 2;
      targetTop = (window.innerHeight - targetH) / 2;
    }

    const thickness = Math.round(Math.min(Math.max(targetH * 0.105, 42), 72));
    const originCx = originRect.left + originRect.width / 2;
    const originCy = originRect.top + originRect.height / 2;
    const targetCx = targetLeft + targetW / 2;
    const targetCy = targetTop + targetH / 2;
    const startScale = originRect.height / targetH;
    const startScaleZ = originRect.width / thickness;

    const nextMetrics: StageMetrics = {
      isDesktop,
      targetLeft,
      targetTop,
      targetW,
      targetH,
      thickness,
      dx: originCx - targetCx,
      dy: originCy - targetCy,
      startScale,
      startScaleZ,
    };

    const rafId = requestAnimationFrame(() => {
      setMetrics(nextMetrics);
    });
    return () => cancelAnimationFrame(rafId);
  }, [getOriginRect, metrics, slug]);

  // Play Shelf -> Table -> Open Flat 3D animation once metrics are ready
  useLayoutEffect(() => {
    if (!metrics) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      gsap.set(tableBackdropRef.current, { opacity: 1, scale: 1 });
      gsap.set(headerRef.current, { opacity: 1, y: 0 });
      const rafId = requestAnimationFrame(() => setIsSettled(true));
      return () => cancelAnimationFrame(rafId);
    }

    const halfT = metrics.thickness / 2;
    const midScale = Math.min(Math.max(metrics.startScale * 1.45, 0.45), 0.72);
    const closedTableScale = metrics.isDesktop ? 0.94 : 0.88;

    const ctx = gsap.context(() => {
      gsap.set(tableBackdropRef.current, { opacity: 0 });
      gsap.set(headerRef.current, { opacity: 0, y: -10 });
      gsap.set(shadowRef.current, { opacity: 0, scaleX: 0.45, scaleY: 0.88 });
      gsap.set(bookRootRef.current, {
        x: metrics.dx,
        y: metrics.dy,
        z: 0,
        scaleX: metrics.startScale,
        scaleY: metrics.startScale,
        scaleZ: metrics.startScaleZ,
        rotateX: 0,
        rotateY: 90,
        rotateZ: 0,
      });
      gsap.set(leftFlapRef.current, { rotateY: 180 });
      gsap.set(spineRef.current, { z: -halfT, rotateY: 90 });
      gsap.set(pageEdgesRef.current, { opacity: 1 });

      const tl = gsap.timeline({
        onComplete: () => {
          setIsSettled(true);
        },
      });
      timelineRef.current = tl;

      // 1. Pull book out of shelf toward viewer
      tl.to(
        bookRootRef.current,
        {
          x: metrics.dx * 0.52,
          y: metrics.dy * 0.38,
          z: 140,
          scaleX: midScale,
          scaleY: midScale,
          scaleZ: midScale,
          rotateX: -5,
          rotateY: 56,
          duration: 0.24,
          ease: "power2.out",
        },
        0
      )
        // Fade in clean dark studio desk beneath the book
        .to(
          tableBackdropRef.current,
          {
            opacity: 1,
            duration: 0.36,
            ease: "power2.out",
          },
          0.04
        )
        // 2. Swing over table center, turn cover up, and settle onto desk
        .to(
          bookRootRef.current,
          {
            x: -metrics.targetW * 0.25,
            y: 0,
            z: 60,
            scaleX: closedTableScale * 0.94,
            scaleY: closedTableScale * 0.94,
            scaleZ: closedTableScale * 0.94,
            rotateX: 18,
            rotateY: 10,
            duration: 0.2,
            ease: "power2.inOut",
          },
          0.22
        )
        .to(
          bookRootRef.current,
          {
            z: halfT,
            scaleX: closedTableScale,
            scaleY: closedTableScale,
            scaleZ: closedTableScale,
            rotateX: 0,
            rotateY: 0,
            duration: 0.18,
            ease: "power3.out",
          },
          0.42
        )
        .to(
          shadowRef.current,
          {
            opacity: 0.72,
            scaleX: 0.52,
            scaleY: 0.96,
            duration: 0.24,
            ease: "power2.out",
          },
          0.34
        )
        // 3. Swing front cover open & lay completely flat on desk
        .to(
          leftFlapRef.current,
          {
            rotateY: 0,
            duration: 0.38,
            ease: "power2.inOut",
          },
          0.56
        )
        .to(
          spineRef.current,
          {
            rotateY: 0,
            duration: 0.34,
            ease: "power2.inOut",
          },
          0.56
        )
        .to(
          pageEdgesRef.current,
          {
            opacity: 0,
            duration: 0.16,
            ease: "power1.out",
          },
          0.6
        )
        .to(
          bookRootRef.current,
          {
            x: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
            z: halfT,
            duration: 0.38,
            ease: "power2.inOut",
          },
          0.56
        )
        .to(
          shadowRef.current,
          {
            opacity: 0.85,
            scaleX: 1,
            scaleY: 1,
            duration: 0.36,
            ease: "power2.inOut",
          },
          0.56
        )
        // 4. Reveal desk controls
        .to(
          headerRef.current,
          {
            opacity: metrics.isDesktop ? 1 : 0,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          },
          0.8
        );
    });

    return () => {
      ctx.revert();
      timelineRef.current = null;
    };
  }, [metrics]);

  // Reverse close animation: close cover -> rotate spine-forward -> slide smoothly into shelf slot
  const handleClose = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    timelineRef.current?.kill();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !metrics) {
      onClosed();
      return;
    }

    // Recompute current shelf slot in case user flipped volumes while on the table
    const latestOrigin = getOriginRect(slug);
    const targetCx = metrics.targetLeft + metrics.targetW / 2;
    const targetCy = metrics.targetTop + metrics.targetH / 2;
    const returnDx = latestOrigin
      ? latestOrigin.left + latestOrigin.width / 2 - targetCx
      : metrics.dx;
    const returnDy = latestOrigin
      ? latestOrigin.top + latestOrigin.height / 2 - targetCy
      : metrics.dy;
    const returnScale = latestOrigin
      ? latestOrigin.height / metrics.targetH
      : metrics.startScale;
    const returnScaleZ = latestOrigin
      ? latestOrigin.width / metrics.thickness
      : metrics.startScaleZ;

    const halfT = metrics.thickness / 2;
    const midScale = Math.min(Math.max(returnScale * 1.45, 0.45), 0.7);
    const closedTableScale = metrics.isDesktop ? 0.94 : 0.88;

    const runCloseTimeline = () => {
      gsap.set(bookRootRef.current, {
        x: 0,
        y: 0,
        z: halfT,
        scaleX: 1,
        scaleY: 1,
        scaleZ: 1,
        rotateX: 0,
        rotateY: 0,
        rotateZ: 0,
      });
      gsap.set(leftFlapRef.current, { rotateY: 0 });
      gsap.set(spineRef.current, { z: -halfT, rotateY: 0 });
      gsap.set(pageEdgesRef.current, { opacity: 0 });
      gsap.set(shadowRef.current, { opacity: 0.85, scaleX: 1, scaleY: 1 });

      const closeTl = gsap.timeline({
        onComplete: () => onClosed(),
      });
      timelineRef.current = closeTl;

      closeTl
        .to(
          headerRef.current,
          { opacity: 0, y: -8, duration: 0.12, ease: "power2.in" },
          0
        )
        .to(
          leftFlapRef.current,
          { rotateY: 180, duration: 0.28, ease: "power2.inOut" },
          0.02
        )
        .to(
          spineRef.current,
          { rotateY: 90, duration: 0.24, ease: "power2.inOut" },
          0.04
        )
        .to(
          pageEdgesRef.current,
          { opacity: 1, duration: 0.14, ease: "power1.in" },
          0.12
        )
        .to(
          bookRootRef.current,
          {
            x: -metrics.targetW * 0.25,
            scaleX: closedTableScale,
            scaleY: closedTableScale,
            scaleZ: closedTableScale,
            duration: 0.28,
            ease: "power2.inOut",
          },
          0.02
        )
        .to(
          shadowRef.current,
          { opacity: 0.55, scaleX: 0.5, duration: 0.24, ease: "power2.inOut" },
          0.02
        )
        // Lift & complete spine-forward 90deg turn BEFORE sliding into shelf slot
        .to(
          bookRootRef.current,
          {
            x: returnDx * 0.56,
            y: returnDy * 0.4,
            z: 130,
            scaleX: midScale,
            scaleY: midScale,
            scaleZ: midScale,
            rotateX: -4,
            rotateY: 90,
            duration: 0.22,
            ease: "power2.inOut",
          },
          0.28
        )
        .to(
          shadowRef.current,
          { opacity: 0, duration: 0.16, ease: "power1.out" },
          0.28
        )
        .to(
          tableBackdropRef.current,
          { opacity: 0, duration: 0.26, ease: "power2.in" },
          0.42
        )
        // Slide straight into shelf slot at exact spine dimensions
        .to(
          bookRootRef.current,
          {
            x: returnDx,
            y: returnDy,
            z: 0,
            scaleX: returnScale,
            scaleY: returnScale,
            scaleZ: returnScaleZ,
            rotateX: 0,
            rotateY: 90,
            duration: 0.2,
            ease: "power2.out",
          },
          0.5
        );
    };

    if (isSettled) {
      setIsSettled(false);
      requestAnimationFrame(runCloseTimeline);
    } else {
      runCloseTimeline();
    }
  }, [getOriginRect, isClosing, isSettled, metrics, onClosed, slug]);

  // Escape key closes the book back to shelf
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleClose]);

  const handleVolumeSwitch = useCallback(
    (nextSlug: string) => {
      if (nextSlug === slug || isClosing) return;
      onSelectSlug(nextSlug);
    },
    [isClosing, onSelectSlug, slug]
  );

  // Subtle tactile fade when switching between volumes while open on the table
  useEffect(() => {
    if (!isSettled || !settledSpreadRef.current) return;
    gsap.fromTo(
      settledSpreadRef.current,
      { opacity: 0.45, scale: 0.992 },
      { opacity: 1, scale: 1, duration: 0.24, ease: "power2.out" }
    );
  }, [isSettled, slug]);

  if (typeof document === "undefined" || !book || !style) return null;

  return createPortal(
    <div
      data-lenis-prevent
      role="dialog"
      aria-modal="true"
      aria-label={`${book.title} project chronicle`}
      className="fixed inset-0 z-40 overflow-hidden text-[#edeaf2]"
      style={{ perspective: "2200px", perspectiveOrigin: "50% 50%" }}
    >
      {/* Clean dark studio desk surface fading in beneath the emerging book */}
      <div
        ref={tableBackdropRef}
        onClick={!isClosing ? handleClose : undefined}
        style={{ willChange: "opacity" }}
        className={`modern-desk-surface bg-[#18151d] absolute inset-0 cursor-pointer ${
          isSettled && !isClosing ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Responsive layout shell matching /projects/[slug] (pointer-events-none so outside clicks hit desk backdrop) */}
      <div className="pointer-events-none relative z-10 flex h-full w-full flex-col px-4 py-4 pb-24 md:pl-24 sm:px-8 sm:py-5 lg:pb-5">
        <div className="mx-auto flex w-full max-w-6xl flex-1 min-h-0 flex-col">
          {/* Desktop header bar (fades in after 3D book opens flat) */}
          <div
            ref={headerRef}
            className={`pointer-events-auto ${
              isSettled && metrics?.isDesktop ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {(!isSettled || metrics?.isDesktop) && (
              <BookDeskHeader
                book={book}
                onClose={handleClose}
                onSelectSlug={handleVolumeSwitch}
              />
            )}
          </div>

          {/* Measurement target + settled desktop two-page spread */}
          <div ref={spreadSlotRef} className="relative flex flex-1 min-h-0 flex-col">
            {isSettled && metrics?.isDesktop && (
              <div
                ref={settledSpreadRef}
                className="modern-book-cover pointer-events-auto relative flex flex-1 min-h-0 flex-col rounded-xl border border-[#6b587b]/55 p-3 sm:p-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2 rounded-lg border border-[#9e8bb0]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none hidden lg:block absolute -top-2 left-[87.5%] z-20 h-11 w-4 -translate-x-1/2 bg-gradient-to-b from-[#f2c14e] to-[#6b587b] shadow-md"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                  }}
                />
                <div className="relative flex flex-1 min-h-0 flex-col rounded-md bg-[#3c3448] p-[2px] shadow-[-4px_1px_0_#4a4158,-7px_2px_0_#2f2939,4px_1px_0_#4a4158,7px_2px_0_#2f2939,0_10px_24px_rgba(0,0,0,0.7)]">
                  <div className="grid flex-1 min-h-0 grid-cols-1 overflow-hidden rounded-[4px] border border-[#6b587b]/40 bg-[#221f25] text-[#edeaf2] lg:grid-cols-2">
                    <BookLeftPage book={book} bookIndex={bookIndex} />
                    <BookRightPage
                      book={book}
                      bookIndex={bookIndex}
                      onSelectSlug={handleVolumeSwitch}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile settled scrollable spread (< 1024px) */}
      {isSettled && metrics && !metrics.isDesktop && (
        <div
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          className="fixed inset-0 z-20 overflow-y-auto px-4 py-4 pb-24 md:pl-24 sm:px-8 sm:py-5 animate-in fade-in duration-200"
        >
          <ProjectBookSpread
            book={book}
            bookIndex={bookIndex}
            onClose={handleClose}
            onSelectSlug={handleVolumeSwitch}
          />
        </div>
      )}

      {/* 3D Animated Book Assembly (active during Shelf -> Table -> Open & Reverse Close) */}
      {metrics && !isSettled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10"
          style={{ perspective: "2200px", perspectiveOrigin: "50% 50%" }}
        >
          {/* GPU-friendly soft table contact shadow underneath the book (no CSS blur filter) */}
          <div
            ref={shadowRef}
            style={{
              left: metrics.targetLeft - 24,
              top: metrics.targetTop - 8,
              width: metrics.targetW + 48,
              height: metrics.targetH + 32,
              background:
                "radial-gradient(ellipse at center, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.35) 52%, transparent 74%)",
              willChange: "transform, opacity",
            }}
            className="absolute opacity-0"
          />

          {/* 3D Book Pivot */}
          <div
            ref={bookRootRef}
            style={{
              left: metrics.targetLeft,
              top: metrics.targetTop,
              width: metrics.targetW,
              height: metrics.targetH,
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
              willChange: "transform",
            }}
            className="absolute"
          >
            {/* RIGHT HALF: Back cover + stacked page edges + Right Page */}
            <div
              style={{
                transform: `translateZ(-${metrics.thickness / 2}px)`,
                transformStyle: "preserve-3d",
              }}
              className="absolute left-1/2 top-0 h-full w-1/2"
            >
              {/* Outer Back Cover (visible if angled from behind) */}
              <div
                style={{
                  transform: "translateZ(-2px) rotateY(180deg)",
                  backfaceVisibility: "hidden",
                  backgroundColor: style.baseColor,
                }}
                className="absolute inset-0 rounded-l-xl border border-[#6b587b]/40 shadow-2xl"
              />

              {/* 3D Stacked Page Fore-Edges (visible while book is closed / rotating onto table) */}
              <div
                ref={pageEdgesRef}
                style={{ transformStyle: "preserve-3d" }}
                className="absolute inset-0"
              >
                {/* Right fore-edge */}
                <div
                  style={{
                    right: "8px",
                    top: "12px",
                    height: "calc(100% - 24px)",
                    width: `${metrics.thickness}px`,
                    transformOrigin: "right center",
                    transform: "rotateY(90deg)",
                    backgroundImage:
                      "repeating-linear-gradient(to right, #3a3345 0px, #584e68 2px, #241f2b 3px, #473f54 5px)",
                  }}
                  className="absolute shadow-inner"
                />
                {/* Top page block edge */}
                <div
                  style={{
                    left: "2px",
                    right: "8px",
                    top: "10px",
                    height: `${metrics.thickness}px`,
                    transformOrigin: "center top",
                    transform: "rotateX(90deg)",
                    backgroundImage:
                      "repeating-linear-gradient(to bottom, #3a3345 0px, #584e68 2px, #241f2b 3px, #473f54 5px)",
                  }}
                  className="absolute"
                />
                {/* Bottom page block edge */}
                <div
                  style={{
                    left: "2px",
                    right: "8px",
                    bottom: "10px",
                    height: `${metrics.thickness}px`,
                    transformOrigin: "center bottom",
                    transform: "rotateX(-90deg)",
                    backgroundImage:
                      "repeating-linear-gradient(to top, #3a3345 0px, #584e68 2px, #241f2b 3px, #473f54 5px)",
                  }}
                  className="absolute"
                />
              </div>

              {/* Inside Face: Right Half of Open Book */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="modern-book-cover relative flex h-full w-full flex-col rounded-r-xl border-y border-r border-[#6b587b]/55 py-3 pr-3 pl-0 sm:py-4 sm:pr-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 right-2 left-0 rounded-r-lg border-y border-r border-[#9e8bb0]/20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-2 left-[75%] z-20 h-11 w-4 -translate-x-1/2 bg-gradient-to-b from-[#f2c14e] to-[#6b587b] shadow-md"
                  style={{
                    clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)",
                  }}
                />
                <div className="relative flex flex-1 min-h-0 flex-col rounded-r-md bg-[#3c3448] p-[2px] pl-0 shadow-[4px_1px_0_#4a4158,7px_2px_0_#2f2939]">
                  <div className="flex flex-1 min-h-0 overflow-hidden rounded-r-[4px] border-y border-r border-[#6b587b]/40 bg-[#221f25] text-[#edeaf2]">
                    {metrics.isDesktop ? (
                      <BookRightPage
                        book={book}
                        bookIndex={bookIndex}
                        className="w-full h-full"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between bg-[#221f25] p-5">
                        <span className="text-[10px] font-bold tracking-[0.22em] text-[#a59daf]">
                          CHRONICLE &amp; CRAFT
                        </span>
                        <p className="text-xs leading-relaxed text-[#dcd6e6] line-clamp-6">
                          {book.story[0]}
                        </p>
                        <span className="text-right text-[10px] tracking-[0.2em] text-[#7b6f8a]">
                          FOLIO {String(bookIndex * 2 + 2).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* SPINE: Connects Back Cover & Front Cover; faces viewer on shelf, tucks under crease when open */}
            <div
              ref={spineRef}
              style={{
                left: `calc(50% - ${metrics.thickness}px)`,
                top: 0,
                width: `${metrics.thickness}px`,
                height: "100%",
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
              className="absolute"
            >
              <div
                style={{
                  transform: "rotateY(180deg)",
                  backfaceVisibility: "hidden",
                }}
                className="absolute inset-0"
              >
                <BookSpineFace
                  book={book}
                  style={style}
                  showShelfDecor={false}
                  romanClassName="text-sm sm:text-base"
                  titleClassName="text-lg sm:text-2xl"
                  paddingYClassName="py-6"
                />
              </div>
            </div>

            {/* LEFT FLAP: Hinged at spine center; Front Cover on outside, Left Page on inside */}
            <div
              ref={leftFlapRef}
              style={{
                transformOrigin: "right center",
                transformStyle: "preserve-3d",
                willChange: "transform",
              }}
              className="absolute left-0 top-0 h-full w-1/2"
            >
              {/* Inside Face: Left Half of Open Book */}
              <div
                style={{
                  transform: `translateZ(-${metrics.thickness / 2}px)`,
                  backfaceVisibility: "hidden",
                }}
                className="modern-book-cover absolute inset-0 flex flex-col rounded-l-xl border-y border-l border-[#6b587b]/55 py-3 pl-3 pr-0 sm:py-4 sm:pl-4"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-2 left-2 right-0 rounded-l-lg border-y border-l border-[#9e8bb0]/20"
                />
                <div className="relative flex flex-1 min-h-0 flex-col rounded-l-md bg-[#3c3448] p-[2px] pr-0 shadow-[-4px_1px_0_#4a4158,-7px_2px_0_#2f2939]">
                  <div className="flex flex-1 min-h-0 overflow-hidden rounded-l-[4px] border-y border-l border-[#6b587b]/40 bg-[#221f25] text-[#edeaf2]">
                    {metrics.isDesktop ? (
                      <BookLeftPage
                        book={book}
                        bookIndex={bookIndex}
                        className="w-full h-full border-b-0 lg:border-r"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col justify-between border-r border-[#6b587b]/30 bg-[#221f25] p-5">
                        <div>
                          <span className="text-[10px] font-bold tracking-[0.22em] text-[#a59daf]">
                            VOL. {book.roman} · OVERVIEW
                          </span>
                          <h2 className="mt-2 text-lg font-bold text-[#edeaf2]">
                            {book.title}
                          </h2>
                        </div>
                        <span className="text-right text-[10px] tracking-[0.2em] text-[#7b6f8a]">
                          FOLIO {String(bookIndex * 2 + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Outside Face: Modern Matte Hardcover Front Cover */}
              <div
                style={{
                  transform: `translateZ(-${metrics.thickness / 2 + 2}px) rotateY(180deg)`,
                  backfaceVisibility: "hidden",
                  backgroundColor: style.baseColor,
                }}
                className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-r-xl border border-[#9e8bb0]/30 p-6 sm:p-10 shadow-[inset_16px_0_28px_rgba(0,0,0,0.45),inset_-4px_0_12px_rgba(237,234,242,0.08)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0.45)_100%)]"
                />

                {/* Minimalist inner frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 sm:inset-6 rounded-lg border border-white/15"
                />
                {/* Spine hinge crease */}
                <div
                  aria-hidden="true"
                  style={{ backgroundColor: style.accentColor }}
                  className="pointer-events-none absolute inset-y-6 left-3 w-[2px] opacity-80"
                />

                <div className="relative z-10 mt-4 flex flex-col items-center gap-2 text-center">
                  <span
                    style={{
                      color: style.textColor ? style.textColor : style.accentColor,
                    }}
                    className="text-[10px] sm:text-xs font-bold tracking-[0.28em]"
                  >
                    VOL. {book.roman} · {book.kind.toUpperCase()}
                  </span>
                  <span className="h-px w-16 bg-white/25" />
                </div>

                <div className="relative z-10 flex flex-col items-center gap-3 px-4 text-center">
                  <h2
                    style={{ color: style.textColor ?? "#edeaf2" }}
                    className="text-2xl sm:text-4xl font-bold tracking-[0.12em] drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]"
                  >
                    {book.title.toUpperCase()}
                  </h2>
                  <p
                    style={{
                      color: style.textColor
                        ? "rgba(29, 23, 18, 0.78)"
                        : "#c7b8d6",
                    }}
                    className="max-w-xs text-xs sm:text-sm leading-relaxed"
                  >
                    {book.chapterNote}
                  </p>
                </div>

                <div className="relative z-10 mb-3 flex flex-col items-center gap-2">
                  <span className="h-px w-20 bg-white/25" />
                  <span
                    style={{
                      color: style.textColor
                        ? "rgba(29, 23, 18, 0.72)"
                        : "#a59daf",
                    }}
                    className="text-[10px] sm:text-xs tracking-[0.26em]"
                  >
                    AYUSH BANGAR · ARCHIVE
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body
  );
}
