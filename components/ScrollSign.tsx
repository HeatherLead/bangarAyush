"use client";

import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const FRAME_START = 3;
const FRAME_END = 102;
const FRAME_COUNT = FRAME_END - FRAME_START + 1;

export default function ScrollSign({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroWrapRef = useRef<HTMLDivElement>(null);
  const bgTextRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const canvas = canvasRef.current;
    const stage = stageRef.current;
    const heroWrap = heroWrapRef.current;
    const bgText = bgTextRef.current;
    const row1 = row1Ref.current;
    const row2 = row2Ref.current;
    if (!canvas || !stage || !heroWrap || !bgText || !row1 || !row2) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = 848;
    canvas.height = 490;

    const frameObj = { frame: 0 };
    let lastFrame = -1;
    const images: HTMLImageElement[] = [];

    const render = (force = false) => {
      const frameIndex = Math.min(
        FRAME_COUNT - 1,
        Math.max(0, Math.round(frameObj.frame))
      );
      if (!force && frameIndex === lastFrame) return;

      const img = images[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      if (canvas.width !== img.naturalWidth || canvas.height !== img.naturalHeight) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }

      lastFrame = frameIndex;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      // Recolor signature stroke to golden accent #f2c14e
      ctx.globalCompositeOperation = "source-in";
      ctx.fillStyle = "#f2c14e";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
    };

    for (let i = FRAME_START; i <= FRAME_END; i++) {
      const idx = i - FRAME_START;
      const img = new Image();
      img.src = `/signSeq/ezgif-frame-${String(i).padStart(3, "0")}.png`;
      img.onload = () => {
        if (idx === Math.round(frameObj.frame)) {
          render(true);
        }
      };
      images.push(img);
    }

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: "(min-width: 768px)",
        isMobile: "(max-width: 767px)",
      },
      (context) => {
        const isDesktop = Boolean(context.conditions?.isDesktop);
        const targetScale = isDesktop ? 0.48 : 0.64;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: "+=200%",
            pin: true,
            scrub: 0.8,
          },
        });

        // Reveal background manifesto typography & subtle horizontal glide
        tl.fromTo(
          bgText,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" },
          0.1
        );

        tl.fromTo(
          row1,
          { xPercent: 4 },
          { xPercent: -8, duration: 1.8, ease: "none" },
          0
        );

        tl.fromTo(
          row2,
          { xPercent: -8 },
          { xPercent: 4, duration: 1.8, ease: "none" },
          0
        );

        // Shrink and fade out the landing page completely
        tl.fromTo(
          heroWrap,
          { scale: 1, opacity: 1, borderRadius: "0px" },
          {
            scale: targetScale,
            opacity: 0,
            borderRadius: "24px",
            duration: 0.55,
            ease: "power2.inOut",
          },
          0
        );

        // Fade in and draw the signature over the background text
        tl.fromTo(
          canvas,
          { opacity: 0 },
          { opacity: 1, duration: 0.15, ease: "none" },
          0.42
        );

        tl.to(
          frameObj,
          {
            frame: FRAME_COUNT - 1,
            snap: "frame",
            ease: "none",
            duration: 1.0,
            onUpdate: () => render(),
          },
          0.45
        );

        // Brief hold at the end so the completed signature rests over the hero
        tl.to({}, { duration: 0.35 }, 1.45);
      }
    );

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <div
      ref={stageRef}
      className="relative h-screen w-full overflow-hidden bg-[#221f25]"
    >
      {/* Subtle ambient glow behind the shrunken hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(107,88,123,0.14)_0%,transparent_68%)]"
      />

      {/* Manifesto typography revealed behind the shrunken landing page */}
      <div
        ref={bgTextRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 flex select-none flex-col justify-center gap-2 overflow-hidden opacity-0"
      >
        <div
          ref={row1Ref}
          className="whitespace-nowrap text-[12vw] md:text-[7.5vw] font-bold uppercase leading-[0.95] tracking-tight text-[#8d79a1]"
        >
          GETTING BETTER EVERYDAY · SMALL STEPS AT A TIME · GETTING BETTER EVERYDAY ·
        </div>
        <div
          ref={row2Ref}
          className="whitespace-nowrap text-[12vw] md:text-[7.5vw] font-bold uppercase leading-[0.95] tracking-tight text-[#edeaf2]"
        >
          BEST VERSION OF MYSELF · EVERY SINGLE DAY · BEST VERSION OF MYSELF ·
        </div>
      </div>

      {/* Landing page hero that shrinks and fades out on scroll */}
      <div
        ref={heroWrapRef}
        className="relative z-20 h-full w-full origin-center overflow-hidden bg-[#2b282e] will-change-transform"
      >
        {children}
      </div>

      {/* Signature drawn on top of the shrunken landing page */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute top-1/2 left-1/2 z-30 aspect-[848/490] w-[82vw] max-w-[780px] -translate-x-1/2 -translate-y-1/2 opacity-0 sm:w-[68vw] md:w-[54vw]"
      />
    </div>
  );
}
